"""Независимый генератор ipc_sessions_golden.json (шаг 2.1-A): sqlite3 + discovery_golden.json + decoded_steps_golden.json,
без кода проекта. Запуск: python gen_ipc_sessions_golden.py <fixtures_dir> <out.json>
Макет корня для списка: 6 .db в conversations/, 5 дескрипторов в brain/<родитель>/.system_generated/subagents/."""
import sqlite3, json, sys, os
fx, out = sys.argv[1], sys.argv[2]
dg = json.load(open(os.path.join(fx, "discovery_golden.json"), encoding="utf-8"))
steps = json.load(open(os.path.join(fx, "decoded_steps_golden.json"), encoding="utf-8"))
STATE = {"SUBAGENT_STATE_ALIVE": ("alive", None), "SUBAGENT_STATE_KILLED": ("killed", None)}
parents_with_brain = set(s["parent_id"] for s in dg["sessions"].values() if s["parent_id"])
sessions, details = [], {}
for cid in sorted(dg["sessions"]):
    s = dg["sessions"][cid]
    f = os.path.join(fx, "antigravity", cid + ".db")
    c = sqlite3.connect("file:" + f + "?mode=ro&immutable=1", uri=True)
    tid, mcid, ttype, src = c.execute("select trajectory_id, cascade_id, trajectory_type, source from trajectory_meta").fetchone()
    assert mcid == cid and tid == s["trajectory_id"]
    d = s["descriptor"]
    sub = None
    if d:
        st, raw = STATE[d["state"]]
        sub = {"type_name": d["type_name"], "role": d["role"], "state": st, "state_raw": raw,
               "spawn_step_index": d["spawn_step_index"], "workspace_uris": d["workspace_uris"]}
    sessions.append({"cascade_id": cid, "trajectory_id": None, "parent_cascade_id": s["parent_id"], "parent_missing": False,
                     "has_database": True, "db_size_bytes": os.path.getsize(f), "db_modified_unix_ms": None,
                     "has_brain_dir": cid in parents_with_brain, "subagent": sub, "child_ids": dg["children"].get(cid, []),
                     "info": None})
    details[cid] = {"trajectory": {"trajectory_id": tid, "cascade_id": mcid, "trajectory_type": ttype, "source": src},
                    "parent_cascade_id": s["parent_id"], "step_count": len(steps[cid + ".db"])}
json.dump({"list": {"sessions": sessions, "root_ids": dg["root_ids"], "problems": []}, "details": details},
          open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1, sort_keys=True)
