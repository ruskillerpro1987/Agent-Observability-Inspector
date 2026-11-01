export function normalizePath(input: string): string {
  let s = input.trim().replace(/^["'`]+|["'`]+$/g, '').trim();
  if (!s) {
    return '';
  }

  if (/^file:\/\//i.test(s)) {
    s = s.slice(7);
    try {
      s = decodeURIComponent(s);
    } catch {
      // keep raw on malformed percent-encoding
    }
    if (/^\/[A-Za-z]:/.test(s)) {
      s = s.slice(1);
    }
  }

  s = s.replace(/\\/g, '/').replace(/\/+/g, '/');

  let prefix = '';
  let rest = s;
  const driveMatch = /^([A-Za-z]):(?:\/|$)(.*)$/.exec(s);
  if (driveMatch) {
    prefix = `${driveMatch[1].toLowerCase()}:/`;
    rest = driveMatch[2];
  } else if (s.startsWith('/')) {
    prefix = '/';
    rest = s.slice(1);
  }

  const rawSegments = rest.split('/');
  const segments: string[] = [];
  for (const seg of rawSegments) {
    if (!seg || seg === '.') {
      continue;
    }
    if (seg === '..') {
      if (segments.length > 0 && segments[segments.length - 1] !== '..') {
        segments.pop();
      } else if (prefix === '') {
        segments.push('..');
      }
    } else {
      segments.push(seg);
    }
  }

  return prefix + segments.join('/');
}

export function pathKey(input: string): string {
  return normalizePath(input).toLowerCase();
}

function isAbsoluteKey(key: string): boolean {
  return /^([a-z]:\/|[/~$%])/.test(key);
}

export function isInside(path: string, root: string): boolean {
  const key = pathKey(path);
  const rawRootKey = pathKey(root);
  if (!key || !rawRootKey) {
    return false;
  }
  const rootKey = rawRootKey.replace(/\/+$/, '');
  if (!isAbsoluteKey(key)) {
    return key !== '..' && !key.startsWith('../');
  }
  return key === rootKey || key.startsWith(`${rootKey}/`);
}

export function relativeTo(path: string, root: string): string | null {
  if (!isInside(path, root)) {
    return null;
  }
  const norm = normalizePath(path);
  if (!isAbsoluteKey(norm.toLowerCase())) {
    return norm;
  }
  const rootNorm = normalizePath(root).replace(/\/+$/, '');
  return norm.slice(rootNorm.length + 1);
}

export function matchesGlob(relPath: string, pattern: string): boolean {
  const normPath = normalizePath(relPath);
  const normPattern = pattern.replace(/\\/g, '/');
  const target = normPattern.includes('/')
    ? normPath
    : normPath.slice(normPath.lastIndexOf('/') + 1);

  let regexStr = '^';
  let i = 0;
  while (i < normPattern.length) {
    if (normPattern.startsWith('**/', i)) {
      regexStr += '(?:.*/)?';
      i += 3;
    } else if (normPattern.startsWith('**', i)) {
      regexStr += '.*';
      i += 2;
    } else if (normPattern[i] === '*') {
      regexStr += '[^/]*';
      i += 1;
    } else if (normPattern[i] === '?') {
      regexStr += '[^/]';
      i += 1;
    } else {
      regexStr += normPattern[i].replace(/[.+^${}()|[\]\\]/g, '\\$&');
      i += 1;
    }
  }
  regexStr += '$';

  return new RegExp(regexStr, 'i').test(target);
}
