#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
spec/tools/coverage.py

Скрипт проверки полноты технической спецификации в spec/parts/
на основе сопоставления с реальной кодовой базой и картой spec/MAP.md.

Возможности:
1. Для каждой из 17 частей извлекает список файлов из spec/MAP.md.
2. Извлекает имена и символы:
   - Rust: #[tauri::command], pub fn, pub struct, pub enum (и варианты), pub const, pub type;
   - TS/React: export function/const/class/interface/type, компоненты, вызовы invoke('...'),
     listen('...') / emit('...');
   - названия событий, ключи настроек, пути файлов в строках;
   - тестовые файлы и тестовые функции/кейсы (считаются отдельно).
3. Проверяет наличие каждого имени в файле спецификации spec/parts/partNN_*.md.
4. Проверяет упоминание каждого файла реализации и теста в спецификации.
5. Формирует подробный отчёт в spec/review/COVERAGE.md с итоговым рейтингом
   наименее покрытых частей.
"""

import os
import sys
import re
import glob
import json
from collections import defaultdict
from dataclasses import dataclass, field
from typing import List, Dict, Set, Tuple, Optional

# --- Структуры данных ---

@dataclass
class ExtractedSymbol:
    category: str       # 'tauri_command', 'pub_fn', 'pub_struct', 'pub_enum', 'enum_variant',
                        # 'pub_const', 'pub_type', 'export_fn', 'export_const', 'export_class',
                        # 'export_interface', 'export_type', 'component', 'invoke_call',
                        # 'listen_call', 'emit_call', 'event_name', 'setting_key', 'file_path_str',
                        # 'test_fn', 'test_case', 'test_suite'
    name: str           # Имя сущности или строковый литерал
    source_file: str    # Относительный путь к файлу источника
    is_test: bool = False

@dataclass
class PartCoverage:
    part_num: str
    part_title: str
    spec_file: str
    impl_files: List[str] = field(default_factory=list)
    test_files: List[str] = field(default_factory=list)
    
    # Списки файлов
    mentioned_impl_files: List[str] = field(default_factory=list)
    unmentioned_impl_files: List[str] = field(default_factory=list)
    content_matched_impl_files: List[str] = field(default_factory=list)  # не названы, но описаны по содержимому
    mentioned_test_files: List[str] = field(default_factory=list)
    unmentioned_test_files: List[str] = field(default_factory=list)
    
    # Списки символов
    impl_symbols: List[ExtractedSymbol] = field(default_factory=list)
    test_symbols: List[ExtractedSymbol] = field(default_factory=list)
    
    mentioned_impl_symbols: List[ExtractedSymbol] = field(default_factory=list)
    unmentioned_impl_symbols: List[ExtractedSymbol] = field(default_factory=list)
    mentioned_test_symbols: List[ExtractedSymbol] = field(default_factory=list)
    unmentioned_test_symbols: List[ExtractedSymbol] = field(default_factory=list)
    
    @property
    def impl_file_cov_pct(self) -> float:
        total = len(self.impl_files)
        return (len(self.mentioned_impl_files) / total * 100.0) if total > 0 else 100.0

    @property
    def test_file_cov_pct(self) -> float:
        total = len(self.test_files)
        return (len(self.mentioned_test_files) / total * 100.0) if total > 0 else 100.0

    @property
    def impl_sym_cov_pct(self) -> float:
        total = len(self.impl_symbols)
        return (len(self.mentioned_impl_symbols) / total * 100.0) if total > 0 else 100.0

    @property
    def test_sym_cov_pct(self) -> float:
        total = len(self.test_symbols)
        return (len(self.mentioned_test_symbols) / total * 100.0) if total > 0 else 100.0

    @property
    def overall_impl_pct(self) -> float:
        """Сводный процент покрытия реализации (файлы + символы)."""
        tot_items = len(self.impl_files) + len(self.impl_symbols)
        ment_items = len(self.mentioned_impl_files) + len(self.mentioned_impl_symbols)
        return (ment_items / tot_items * 100.0) if tot_items > 0 else 100.0

    @property
    def overall_score(self) -> float:
        """Взвешенный балл: 40% файлы реализации, 45% символы реализации, 15% тестовые файлы."""
        return (
            0.40 * self.impl_file_cov_pct +
            0.45 * self.impl_sym_cov_pct +
            0.15 * self.test_file_cov_pct
        )

# --- Вспомогательные функции очистки и извлечения ---

def clean_comments(code: str) -> str:
    """Удаляет однострочные и многострочные комментарии."""
    code = re.sub(r'//[^\n]*', '', code)
    code = re.sub(r'/\*[\s\S]*?\*/', '', code)
    return code

def is_pascal_case_component(name: str) -> bool:
    """Проверяет, является ли имя PascalCase компонентом (а не SCREAMING_SNAKE_CASE константой)."""
    return bool(re.match(r'^[A-Z][a-zA-Z0-9]+$', name)) and any(c.islower() for c in name)

def extract_rust_enum_variants(code: str) -> List[Tuple[str, List[str]]]:
    """Извлекает публичные перечисления и их варианты с учётом вложенных структур и атрибутов."""
    results = []
    pattern = r'pub\s+enum\s+([A-Za-z0-9_]+)\s*\{'
    for match in re.finditer(pattern, code):
        enum_name = match.group(1)
        start = match.end()
        depth = 1
        i = start
        while i < len(code) and depth > 0:
            if code[i] == '{':
                depth += 1
            elif code[i] == '}':
                depth -= 1
            i += 1
        body = code[start:i - 1]
        
        # Удаляем комментарии
        body = re.sub(r'//[^\n]*', '', body)
        body = re.sub(r'/\*[\s\S]*?\*/', '', body)
        
        variants = []
        d = 0
        attr_depth = 0
        cur: List[str] = []
        j = 0
        while j < len(body):
            ch = body[j]
            # Пропуск атрибутов #[...]
            if ch == '#' and j + 1 < len(body) and body[j + 1] == '[':
                attr_depth += 1
                j += 2
                continue
            if attr_depth > 0:
                if ch == '[':
                    attr_depth += 1
                elif ch == ']':
                    attr_depth -= 1
                j += 1
                continue
            
            if ch in '({':
                d += 1
            elif ch in ')}':
                d -= 1
            elif ch == ',' and d == 0:
                chunk = ''.join(cur).strip()
                if chunk:
                    vm = re.match(r'^([A-Za-z0-9_]+)', chunk)
                    if vm and vm.group(1) not in ['pub', 'where', 'default', 'mut']:
                        variants.append(vm.group(1))
                cur = []
                j += 1
                continue
            cur.append(ch)
            j += 1
            
        chunk = ''.join(cur).strip()
        if chunk:
            vm = re.match(r'^([A-Za-z0-9_]+)', chunk)
            if vm and vm.group(1) not in ['pub', 'where', 'default', 'mut']:
                variants.append(vm.group(1))
                
        results.append((enum_name, variants))
    return results

def extract_rust_symbols(filepath: str, is_test: bool) -> List[ExtractedSymbol]:
    symbols: List[ExtractedSymbol] = []
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Warning: unable to read {filepath}: {e}", file=sys.stderr)
        return symbols

    cleaned = clean_comments(content)
    
    # 1. #[tauri::command] функции
    for m in re.finditer(r'#\[tauri::command\](?:[\s\S]*?)fn\s+([A-Za-z0-9_]+)', content):
        symbols.append(ExtractedSymbol('tauri_command', m.group(1), filepath, is_test))
        
    # 2. pub fn
    for m in re.finditer(r'pub\s+(?:async\s+|unsafe\s+|const\s+)*fn\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('pub_fn', m.group(1), filepath, is_test))

    # Тестовые функции для тестовых файлов
    if is_test:
        for m in re.finditer(r'(?:#\[(?:tokio::)?test\][\s\S]*?)?(?:async\s+)?fn\s+(test_[A-Za-z0-9_]+)', content):
            symbols.append(ExtractedSymbol('test_fn', m.group(1), filepath, True))
        
    # 3. pub struct
    for m in re.finditer(r'pub\s+struct\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('pub_struct', m.group(1), filepath, is_test))
        
    # 4. pub enum и варианты
    enums_with_variants = extract_rust_enum_variants(cleaned)
    for enum_name, variants in enums_with_variants:
        symbols.append(ExtractedSymbol('pub_enum', enum_name, filepath, is_test))
        for v in variants:
            symbols.append(ExtractedSymbol('enum_variant', v, filepath, is_test))
            
    # 5. pub const
    for m in re.finditer(r'pub\s+const\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('pub_const', m.group(1), filepath, is_test))
        
    # 6. pub type
    for m in re.finditer(r'pub\s+type\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('pub_type', m.group(1), filepath, is_test))
        
    # 7. Названия событий в emits: app.emit("...", ...), window.emit("...", ...)
    for m in re.finditer(r'(?:app|window|emitter|\.emit)\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        ev_name = m.group(1).strip()
        if ev_name and len(ev_name) < 80:
            symbols.append(ExtractedSymbol('event_name', ev_name, filepath, is_test))

    # 8. Ключи настроек: PRAGMA
    for m in re.finditer(r'PRAGMA\s+([a-zA-Z0-9_]+)', cleaned, re.IGNORECASE):
        symbols.append(ExtractedSymbol('setting_key', m.group(1), filepath, is_test))
        
    # Переменные окружения (настройки адаптеров)
    for m in re.finditer(r'env::var(?:_os)?\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('setting_key', m.group(1), filepath, is_test))

    # 9. Пути файлов в строках
    for m in re.finditer(r'[\x27\x22]([a-zA-Z0-9_\-\./\\\*]+\.(?:db|wal|json|jsonl|rs|ts|tsx|html|css|md|sqlite|vscdb))[\x27\x22]', cleaned):
        p_str = m.group(1).strip()
        if len(p_str) > 3 and not p_str.startswith('.'):
            symbols.append(ExtractedSymbol('file_path_str', p_str, filepath, is_test))

    return symbols

def extract_ts_symbols(filepath: str, is_test: bool) -> List[ExtractedSymbol]:
    symbols: List[ExtractedSymbol] = []
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
    except Exception as e:
        print(f"Warning: unable to read {filepath}: {e}", file=sys.stderr)
        return symbols

    cleaned = clean_comments(content)
    
    # 1. export function
    for m in re.finditer(r'export\s+(?:async\s+)?function\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('export_fn', m.group(1), filepath, is_test))
        
    # 2. export const
    for m in re.finditer(r'export\s+const\s+([A-Za-z0-9_]+)', cleaned):
        name = m.group(1)
        if filepath.endswith('.tsx') and is_pascal_case_component(name):
            symbols.append(ExtractedSymbol('component', name, filepath, is_test))
        else:
            symbols.append(ExtractedSymbol('export_const', name, filepath, is_test))
            
    # 3. export class
    for m in re.finditer(r'export\s+class\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('export_class', m.group(1), filepath, is_test))
        
    # 4. export interface
    for m in re.finditer(r'export\s+interface\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('export_interface', m.group(1), filepath, is_test))
        
    # 5. export type
    for m in re.finditer(r'export\s+type\s+([A-Za-z0-9_]+)', cleaned):
        symbols.append(ExtractedSymbol('export_type', m.group(1), filepath, is_test))
        
    # 6. React компоненты в .tsx
    if filepath.endswith('.tsx'):
        for m in re.finditer(r'(?:export\s+default\s+function|export\s+function|const|function)\s+([A-Z][a-zA-Z0-9_]+)\s*(?:=|:|\()', cleaned):
            cname = m.group(1)
            if is_pascal_case_component(cname):
                if not any(s.category == 'component' and s.name == cname for s in symbols):
                    symbols.append(ExtractedSymbol('component', cname, filepath, is_test))

    # Тестовые блоки и описания
    if is_test:
        for m in re.finditer(r'(?:it|test)\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
            symbols.append(ExtractedSymbol('test_case', m.group(1), filepath, True))
        for m in re.finditer(r'describe\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
            symbols.append(ExtractedSymbol('test_suite', m.group(1), filepath, True))

    # 7. invoke('...')
    for m in re.finditer(r'invoke\s*(?:<[^>]+>)?\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('invoke_call', m.group(1), filepath, is_test))
        
    # 8. listen('...')
    for m in re.finditer(r'listen\s*(?:<[^>]+>)?\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('listen_call', m.group(1), filepath, is_test))
        
    # 9. emit('...')
    for m in re.finditer(r'emit\s*(?:<[^>]+>)?\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('emit_call', m.group(1), filepath, is_test))
        
    # 10. Ключи настроек: localStorage
    for m in re.finditer(r'localStorage\.(?:getItem|setItem|removeItem)\s*\(\s*[\x27\x22]([^\x27\x22]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('setting_key', m.group(1), filepath, is_test))

    # 11. Названия событий в строках: "namespace:event", case 'event':
    for m in re.finditer(r'[\x27\x22]([a-z0-9_-]+:[a-z0-9_-]+)[\x27\x22]', cleaned):
        symbols.append(ExtractedSymbol('event_name', m.group(1), filepath, is_test))
    for m in re.finditer(r'case\s+[\x27\x22]([a-zA-Z0-9_-]+)[\x27\x22]:', cleaned):
        c_val = m.group(1).strip()
        if len(c_val) > 2:
            symbols.append(ExtractedSymbol('event_name', c_val, filepath, is_test))

    # 12. Пути файлов в строках
    for m in re.finditer(r'[\x27\x22]([a-zA-Z0-9_\-\./\\\*]+\.(?:db|wal|json|jsonl|rs|ts|tsx|html|css|md|sqlite|vscdb))[\x27\x22]', cleaned):
        p_str = m.group(1).strip()
        if len(p_str) > 3 and not p_str.startswith('.'):
            symbols.append(ExtractedSymbol('file_path_str', p_str, filepath, is_test))

    return symbols

def extract_json_symbols(filepath: str, is_test: bool) -> List[ExtractedSymbol]:
    symbols: List[ExtractedSymbol] = []
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
        if isinstance(data, list):
            for item in data:
                if isinstance(item, str):
                    symbols.append(ExtractedSymbol('setting_key', item, filepath, is_test))
        elif isinstance(data, dict):
            for k, v in data.items():
                symbols.append(ExtractedSymbol('setting_key', k, filepath, is_test))
    except Exception as e:
        print(f"Warning: unable to parse JSON {filepath}: {e}", file=sys.stderr)
    return symbols

def extract_symbols(filepath: str, is_test: bool) -> List[ExtractedSymbol]:
    norm = filepath.replace('\\', '/')
    if norm.endswith('.rs'):
        return extract_rust_symbols(norm, is_test)
    elif norm.endswith('.ts') or norm.endswith('.tsx'):
        return extract_ts_symbols(norm, is_test)
    elif norm.endswith('.json'):
        return extract_json_symbols(norm, is_test)
    return []

# --- Проверка упоминания в спецификации ---

def rust_module_paths(norm_path: str) -> List[str]:
    """src-tauri/src/storage/snapshot_replica.rs -> ['storage::snapshot_replica'];
    src-tauri/src/domain/mod.rs -> ['domain']; lib.rs/main.rs -> []."""
    if not norm_path.endswith('.rs'):
        return []
    p = norm_path
    for root in ('src-tauri/src/', 'src/'):
        idx = p.find(root)
        if idx != -1:
            p = p[idx + len(root):]
            break
    else:
        return []
    segs = p[:-3].split('/')
    if segs[-1] == 'mod':
        segs = segs[:-1]
    if not segs or segs[-1] in ('lib', 'main'):
        return []
    return ['::'.join(segs)]


def ts_module_paths(norm_path: str) -> List[str]:
    """src/store/useAgentStore.ts -> ['store/useAgentStore'];
    src/components/diff/index.ts -> ['components/diff']."""
    m = re.search(r'(?:^|/)src/(.+)\.(?:ts|tsx|js|jsx)$', norm_path)
    if not m:
        return []
    p = m.group(1)
    if p.endswith('/index'):
        p = p[:-len('/index')]
    return [p] if p else []


def is_file_mentioned(filepath: str, spec_text: str) -> bool:
    """Проверяет, упомянут ли файл в тексте спецификации:
    по пути, по суффиксу пути, по имени файла, по пути Rust-модуля (a::b)
    или по пути TS-модуля без расширения (store/useAgentStore)."""
    norm_path = filepath.replace('\\', '/')
    basename = os.path.basename(norm_path)

    # 1. Полный путь (с прямыми или обратными слэшами)
    if norm_path in spec_text or norm_path.replace('/', '\\') in spec_text:
        return True

    # 2. Суффикс пути (последние 2 или 3 сегмента, например domain/events.rs)
    parts = norm_path.split('/')
    for n in (2, 3):
        if len(parts) >= n:
            suffix = '/'.join(parts[-n:])
            if suffix in spec_text or suffix.replace('/', '\\') in spec_text:
                return True

    # 3. Имя файла (если оно не общее, как mod.rs или index.ts)
    generic_names = {'mod.rs', 'index.ts', 'index.tsx', 'types.ts', 'types.rs', 'schema.rs', 'events.rs'}
    if basename not in generic_names:
        if re.search(r'[`"\'/]' + re.escape(basename) + r'[`"\'\s,\.\)]', spec_text) or basename in spec_text:
            return True

    # 4. Путь Rust-модуля: storage::snapshot_replica, crate::domain::events, domain::hlc::HlcClock.
    #    Для mod.rs (модуль-папка) засчитывается и использование подмодулей: domain::...
    for mod_path in rust_module_paths(norm_path):
        if '::' in mod_path:
            pat = r'(?<![A-Za-z0-9_])(?:crate::)?' + re.escape(mod_path) + r'(?![A-Za-z0-9_])'
        else:
            # Однословный модуль (domain, metrics): только domain::..., crate::domain или `domain`
            pat = (r'(?<![A-Za-z0-9_])(?:crate::' + re.escape(mod_path) + r'(?![A-Za-z0-9_])|'
                   + re.escape(mod_path) + r'::|`' + re.escape(mod_path) + r'`)')
        if re.search(pat, spec_text):
            return True

    # 5. Путь TS-модуля без расширения: store/useAgentStore, @/components/diff
    for mod_path in ts_module_paths(norm_path):
        pat = r'(?<![A-Za-z0-9_])' + re.escape(mod_path) + r'(?![A-Za-z0-9_])'
        if re.search(pat, spec_text):
            return True

    return False

CONTENT_MATCH_RATIO = 0.5   # доля собственных имён файла, упомянутых в спецификации
CONTENT_MATCH_MIN_LEN = 6   # короткие общие имена (new, id, Error) не учитываются


def is_file_described_by_content(filepath: str, spec_text: str) -> bool:
    """Файл не назван, но его содержимое описано: не меньше половины его
    значимых имён (длиной от 6 символов) встречаются в спецификации."""
    if not os.path.exists(filepath):
        return False
    names = {sym.name for sym in extract_symbols(filepath, is_test=False)
             if len(sym.name) >= CONTENT_MATCH_MIN_LEN}
    if not names:
        return False
    hit = sum(1 for n in names if is_symbol_mentioned(n, spec_text))
    return hit / len(names) >= CONTENT_MATCH_RATIO


def is_symbol_mentioned(name: str, spec_text: str) -> bool:
    """Проверяет, упомянуто ли имя или строковый литерал в тексте спецификации."""
    if not name:
        return False
    # Для стандартных идентификаторов используем границы слов \b
    if re.match(r'^[A-Za-z0-9_]+$', name):
        return bool(re.search(r'\b' + re.escape(name) + r'\b', spec_text))
    # Для строк с дефисами, двоеточиями, пробелами или слэшами — проверка вхождения
    return name in spec_text

# --- Основной анализ по частям ---

def run_coverage_analysis(map_file: str, parts_dir: str) -> List[PartCoverage]:
    with open(map_file, 'r', encoding='utf-8') as f:
        map_text = f.read()

    part_headers = list(re.finditer(r'^###\s+Part\s+(\d+):\s*(.+)$', map_text, re.MULTILINE))
    spec_files = sorted(glob.glob(os.path.join(parts_dir, 'part*.md')))
    
    results: List[PartCoverage] = []

    for i, h in enumerate(part_headers):
        p_num = h.group(1)
        p_title = h.group(2).strip()
        spec_file = spec_files[i] if i < len(spec_files) else ""
        
        start_pos = h.end()
        end_pos = part_headers[i + 1].start() if i + 1 < len(part_headers) else len(map_text)
        section_text = map_text[start_pos:end_pos]
        
        # 1. Извлечение файлов реализации из блока "Файлы реализации"
        impl_m = re.search(r'\*\*Файлы реализации\*\*:(.*?)(?:\n\s*-\s*\*\*|\n---|\Z)', section_text, re.DOTALL)
        raw_impl: List[str] = []
        if impl_m:
            for line in impl_m.group(1).splitlines():
                line = line.strip()
                m = re.search(r'`([^`]+)`', line)
                if m:
                    raw_impl.append(m.group(1).strip())
                    
        # 2. Извлечение тестовых файлов из блока "Связанные тесты"
        test_m = re.search(r'\*\*Связанные тесты\*\*:(.*?)(?:\n\s*-\s*\*\*|\n---|\Z)', section_text, re.DOTALL)
        raw_tests: List[str] = []
        if test_m:
            matches = re.findall(r'`([^`]+)`', test_m.group(1))
            for m in matches:
                m = m.strip()
                candidates = [m, f"src-tauri/tests/{m}", f"tests/{m}", f"src-tauri/src/{m}", f"src/{m}"]
                for c in candidates:
                    if os.path.exists(c) and not os.path.isdir(c):
                        raw_tests.append(c.replace('\\', '/'))
                        break
                        
        impl_files: List[str] = []
        test_files_set: Set[str] = set(raw_tests)
        
        for fp in raw_impl:
            fp = fp.replace('\\', '/')
            if '.test.' in fp or '.spec.' in fp or fp.endswith('_test.rs') or '/tests/' in fp:
                test_files_set.add(fp)
            else:
                impl_files.append(fp)
                
        test_files = sorted(list(test_files_set))
        
        part_cov = PartCoverage(
            part_num=p_num,
            part_title=p_title,
            spec_file=spec_file,
            impl_files=impl_files,
            test_files=test_files
        )
        
        spec_text = ""
        if os.path.exists(spec_file):
            with open(spec_file, 'r', encoding='utf-8') as sf:
                spec_text = sf.read()
                
        # Проверка упоминания файлов
        for f in impl_files:
            if is_file_mentioned(f, spec_text):
                part_cov.mentioned_impl_files.append(f)
            elif is_file_described_by_content(f, spec_text):
                part_cov.mentioned_impl_files.append(f)
                part_cov.content_matched_impl_files.append(f)
            else:
                part_cov.unmentioned_impl_files.append(f)
                
        for f in test_files:
            if is_file_mentioned(f, spec_text):
                part_cov.mentioned_test_files.append(f)
            else:
                part_cov.unmentioned_test_files.append(f)
                
        # Извлечение и проверка символов реализации
        seen_impl_syms: Set[Tuple[str, str]] = set()
        for f in impl_files:
            if os.path.exists(f):
                syms = extract_symbols(f, is_test=False)
                for s in syms:
                    key = (s.category, s.name)
                    if key not in seen_impl_syms:
                        seen_impl_syms.add(key)
                        part_cov.impl_symbols.append(s)
                        if is_symbol_mentioned(s.name, spec_text):
                            part_cov.mentioned_impl_symbols.append(s)
                        else:
                            part_cov.unmentioned_impl_symbols.append(s)
                            
        # Извлечение и проверка тестовых символов (считаем отдельно)
        seen_test_syms: Set[Tuple[str, str]] = set()
        for f in test_files:
            if os.path.exists(f):
                syms = extract_symbols(f, is_test=True)
                for s in syms:
                    key = (s.category, s.name)
                    if key not in seen_test_syms:
                        seen_test_syms.add(key)
                        part_cov.test_symbols.append(s)
                        if is_symbol_mentioned(s.name, spec_text):
                            part_cov.mentioned_test_symbols.append(s)
                        else:
                            part_cov.unmentioned_test_symbols.append(s)
                            
        results.append(part_cov)

    return results

# --- Генерация отчёта Markdown ---

def generate_markdown_report(results: List[PartCoverage], output_path: str):
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    total_impl_files = sum(len(r.impl_files) for r in results)
    ment_impl_files = sum(len(r.mentioned_impl_files) for r in results)
    total_impl_syms = sum(len(r.impl_symbols) for r in results)
    ment_impl_syms = sum(len(r.mentioned_impl_symbols) for r in results)
    
    total_test_files = sum(len(r.test_files) for r in results)
    ment_test_files = sum(len(r.mentioned_test_files) for r in results)
    total_test_syms = sum(len(r.test_symbols) for r in results)
    ment_test_syms = sum(len(r.mentioned_test_symbols) for r in results)
    
    avg_impl_files_pct = (ment_impl_files / total_impl_files * 100.0) if total_impl_files else 0.0
    avg_impl_syms_pct = (ment_impl_syms / total_impl_syms * 100.0) if total_impl_syms else 0.0
    avg_test_files_pct = (ment_test_files / total_test_files * 100.0) if total_test_files else 0.0
    avg_test_syms_pct = (ment_test_syms / total_test_syms * 100.0) if total_test_syms else 0.0
    
    lines: List[str] = []
    lines.append("# COVERAGE.md — Отчёт о полноте технической спецификации (spec/parts/)\n")
    lines.append("> **Назначение документа**: Автоматический аудит полноты покрытия кодовой базы спецификациями в `spec/parts/`.")
    lines.append("> Сформирован скриптом `spec/tools/coverage.py` на основе карты проекта `spec/MAP.md`.")
    lines.append("> **Правило разделения**: Тестовые файлы и тестовые сценарии анализируются и подсчитываются строго отдельно от производственного кода.\n")
    lines.append("---\n")
    
    # 1. Сводная таблица
    lines.append("## 1. Сводные метрики проекта\n")
    lines.append("| Категория | Всего в коде | Упомянуто в spec/ | Процент покрытия |")
    lines.append("|---|:---:|:---:|:---:|")
    lines.append(f"| **Файлы реализации (Production)** | {total_impl_files} | {ment_impl_files} | **{avg_impl_files_pct:.1f}%** |")
    lines.append(f"| **Имена и контракты (Production Symbols)** | {total_impl_syms} | {ment_impl_syms} | **{avg_impl_syms_pct:.1f}%** |")
    lines.append(f"| **Тестовые файлы (Test Suites)** | {total_test_files} | {ment_test_files} | **{avg_test_files_pct:.1f}%** |")
    lines.append(f"| **Тестовые кейсы и символы (Test Symbols)** | {total_test_syms} | {ment_test_syms} | **{avg_test_syms_pct:.1f}%** |")
    lines.append("\n---\n")
    
    # 2. Таблица по частям
    lines.append("## 2. Покрытие по частям (Parts 01–17)\n")
    lines.append("| Часть | Название подсистемы | Файлы кода | Символы кода | Тест-файлы | Тест-символы | Сводный балл |")
    lines.append("|---|---|:---:|:---:|:---:|:---:|:---:|")
    
    for r in results:
        impl_f_str = f"{len(r.mentioned_impl_files)}/{len(r.impl_files)} ({r.impl_file_cov_pct:.1f}%)"
        impl_s_str = f"{len(r.mentioned_impl_symbols)}/{len(r.impl_symbols)} ({r.impl_sym_cov_pct:.1f}%)"
        test_f_str = f"{len(r.mentioned_test_files)}/{len(r.test_files)} ({r.test_file_cov_pct:.1f}%)"
        test_s_str = f"{len(r.mentioned_test_symbols)}/{len(r.test_symbols)} ({r.test_sym_cov_pct:.1f}%)"
        lines.append(f"| **Part {r.part_num}** | {r.part_title} | {impl_f_str} | {impl_s_str} | {test_f_str} | {test_s_str} | **{r.overall_score:.1f}%** |")
        
    lines.append("\n---\n")
    
    # 3. Детальный разбор по каждой части
    lines.append("## 3. Детальный реестр пробелов по каждой части\n")
    
    for r in results:
        lines.append(f"### Part {r.part_num}: {r.part_title}\n")
        lines.append(f"- **Файл спецификации**: [`{os.path.basename(r.spec_file)}`](file:///{os.path.abspath(r.spec_file).replace('\\', '/')})")
        lines.append(f"- **Покрытие файлов реализации**: {len(r.mentioned_impl_files)}/{len(r.impl_files)} (**{r.impl_file_cov_pct:.1f}%**)")
        lines.append(f"- **Покрытие символов реализации**: {len(r.mentioned_impl_symbols)}/{len(r.impl_symbols)} (**{r.impl_sym_cov_pct:.1f}%**)")
        lines.append(f"- **Покрытие тестовых файлов**: {len(r.mentioned_test_files)}/{len(r.test_files)} (**{r.test_file_cov_pct:.1f}%**)")
        lines.append(f"- **Покрытие тестовых сценариев**: {len(r.mentioned_test_symbols)}/{len(r.test_symbols)} (**{r.test_sym_cov_pct:.1f}%**)")
        lines.append(f"- **Интегральный балл части**: **{r.overall_score:.1f}%**\n")
        
        # Файлы, засчитанные по содержимому (не названы, но их имена описаны)
        if r.content_matched_impl_files:
            lines.append("#### ℹ️ Файлы засчитаны по содержимому (не названы, но описаны):")
            for f in r.content_matched_impl_files:
                lines.append(f"- `{f}`")
            lines.append("")

        # Неупомянутые файлы реализации
        if r.unmentioned_impl_files:
            lines.append("#### ⚠️ Неупомянутые файлы реализации:")
            for f in r.unmentioned_impl_files:
                lines.append(f"- `{f}`")
            lines.append("")
        else:
            lines.append("#### ✅ Все файлы реализации упомянуты в спецификации.\n")
            
        # Неупомянутые символы реализации
        if r.unmentioned_impl_symbols:
            lines.append(f"#### ⚠️ Неупомянутые имена и контракты реализации ({len(r.unmentioned_impl_symbols)}):")
            # Группировка по категориям
            cat_groups = defaultdict(list)
            for s in r.unmentioned_impl_symbols:
                cat_groups[s.category].append((s.name, s.source_file))
            for cat, items in sorted(cat_groups.items()):
                lines.append(f"- **{cat}** ({len(items)}):")
                for sname, ssrc in items[:20]:
                    lines.append(f"  - `{sname}` (из `{ssrc}`)")
                if len(items) > 20:
                    lines.append(f"  - *... и ещё {len(items) - 20} имён*")
            lines.append("")
        else:
            lines.append("#### ✅ Все ключевые имена и контракты реализации упомянуты.\n")
            
        # Тестовые файлы
        if r.unmentioned_test_files:
            lines.append("#### ⚠️ Неупомянутые тестовые файлы:")
            for f in r.unmentioned_test_files:
                lines.append(f"- `{f}`")
            lines.append("")
        else:
            lines.append("#### ✅ Все связанные тестовые файлы упомянуты.\n")

        # Тестовые символы (краткая сводка)
        if r.unmentioned_test_symbols:
            sample_unment_tests = [s.name for s in r.unmentioned_test_symbols[:8]]
            lines.append(f"- *Неупомянутые тестовые кейсы*: {len(r.unmentioned_test_symbols)} шт. (примеры: `{', '.join(sample_unment_tests)}`)\n")
            
        lines.append("---\n")
        
    # 4. Анализ частей с наименьшим покрытием
    lines.append("## 4. Рейтинг частей и анализ наименее покрытых областей\n")
    
    # Сортировка по общему баллу по возрастанию (худшие в начале)
    sorted_by_score = sorted(results, key=lambda x: x.overall_score)
    
    lines.append("### 4.1. Рейтинг покрытия (от худших к лучшим)\n")
    lines.append("| Ранг | Часть | Подсистема | Файлы кода | Символы кода | Тест-файлы | Итог | Статус |")
    lines.append("|:---:|---|---|:---:|:---:|:---:|:---:|:---:|")
    for idx, r in enumerate(sorted_by_score, 1):
        status = "🔴 Критично" if r.overall_score < 75.0 else ("🟡 Требует внимания" if r.overall_score < 85.0 else "🟢 Отлично")
        lines.append(f"| {idx} | **Part {r.part_num}** | {r.part_title} | {r.impl_file_cov_pct:.1f}% | {r.impl_sym_cov_pct:.1f}% | {r.test_file_cov_pct:.1f}% | **{r.overall_score:.1f}%** | {status} |")
    lines.append("\n")
    
    lines.append("### 4.2. Детальный разбор ТОП-5 наименее покрытых частей\n")
    for idx, r in enumerate(sorted_by_score[:5], 1):
        lines.append(f"#### {idx}. Part {r.part_num}: {r.part_title} (Балл: {r.overall_score:.1f}%)\n")
        reasons = []
        if r.impl_file_cov_pct < 85.0:
            reasons.append(f"низкое упоминание файлов реализации ({r.impl_file_cov_pct:.1f}%, пропущено {len(r.unmentioned_impl_files)} файлов)")
        if r.impl_sym_cov_pct < 85.0:
            reasons.append(f"пропуск публичных символов ({r.impl_sym_cov_pct:.1f}%, не упомянуто {len(r.unmentioned_impl_symbols)} имён)")
        if not reasons:
            reasons.append(f"небольшие пропуски во второстепенных символах или barrel-файлах")
        lines.append(f"- **Ключевой фактор отставания**: {'; '.join(reasons)}.")
        
        if r.unmentioned_impl_files:
            lines.append(f"- **Не упомянутые файлы**: `{', '.join(r.unmentioned_impl_files)}`")
        if r.unmentioned_impl_symbols:
            top_syms = [f"`{s.name}` ({s.category})" for s in r.unmentioned_impl_symbols[:6]]
            lines.append(f"- **Примеры пропущенных символов**: {', '.join(top_syms)}")
        lines.append("- **Рекомендация по исправлению**: добавить ссылки на пропущенные файлы в секции архитектуры и дополнить таблицы DTO/функций неупомянутыми контрактами.\n")

    with open(output_path, 'w', encoding='utf-8') as out_f:
        out_f.write('\n'.join(lines))
        
    print(f"\n[OK] Coverage report written to {output_path}")

# --- Точка входа ---

def main():
    repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
    # Пути к файлам кода в MAP.md относительные — работаем из корня проекта,
    # откуда бы ни запустили скрипт (двойной клик, другая папка).
    os.chdir(repo_root)
    map_file = os.path.join(repo_root, 'spec', 'MAP.md')
    parts_dir = os.path.join(repo_root, 'spec', 'parts')
    output_md = os.path.join(repo_root, 'spec', 'review', 'COVERAGE.md')
    
    if not os.path.exists(map_file):
        print(f"Error: MAP.md not found at {map_file}", file=sys.stderr)
        sys.exit(1)
        
    if not os.path.isdir(parts_dir):
        print(f"Error: spec/parts directory not found at {parts_dir}", file=sys.stderr)
        sys.exit(1)

    print("================================================================================")
    print(" Agent Observability Inspector — Specification Coverage Analyzer")
    print("================================================================================")
    print(f"Reading MAP:   {map_file}")
    print(f"Reading Parts: {parts_dir}")
    print(f"Target Report: {output_md}")
    print("--------------------------------------------------------------------------------")
    
    results = run_coverage_analysis(map_file, parts_dir)
    generate_markdown_report(results, output_md)
    
    print("\n--------------------------------------------------------------------------------")
    print(f"{'Part':<8} | {'Impl Files':<12} | {'Impl Syms':<12} | {'Test Files':<12} | {'Score':<8}")
    print("--------------------------------------------------------------------------------")
    for r in results:
        print(f"Part {r.part_num:<3} | {r.impl_file_cov_pct:5.1f}% ({len(r.mentioned_impl_files):>2}/{len(r.impl_files):<2}) | {r.impl_sym_cov_pct:5.1f}% ({len(r.mentioned_impl_symbols):>3}/{len(r.impl_symbols):<3}) | {r.test_file_cov_pct:5.1f}% ({len(r.mentioned_test_files):>2}/{len(r.test_files):<2}) | {r.overall_score:5.1f}%")
    print("--------------------------------------------------------------------------------")

    sorted_worst = sorted(results, key=lambda x: x.overall_score)
    print("\nХУЖЕ ВСЕГО ПОКРЫТЫ:")
    for idx, w in enumerate(sorted_worst[:3], 1):
        print(f"  {idx}. Part {w.part_num} ({w.part_title}): {w.overall_score:.1f}% (файлы: {w.impl_file_cov_pct:.1f}%, символы: {w.impl_sym_cov_pct:.1f}%)")
    print("================================================================================\n")

def _pause_if_double_clicked():
    # При запуске двойным кликом окно Windows закрывается сразу — ждём Enter.
    # Агенты и CI запускают без интерактивного ввода, им пауза не мешает.
    if sys.platform == 'win32' and sys.stdin is not None and sys.stdin.isatty() and '--no-pause' not in sys.argv:
        try:
            input("Нажмите Enter, чтобы закрыть окно...")
        except EOFError:
            pass


if __name__ == '__main__':
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding='utf-8', errors='replace')
        except Exception:
            pass
    code = 0
    try:
        main()
    except SystemExit as e:
        code = e.code if isinstance(e.code, int) else 1
    except Exception:
        import traceback
        traceback.print_exc()
        code = 1
    _pause_if_double_clicked()
    sys.exit(code)
