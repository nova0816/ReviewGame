"""Heteronym Single-Word TTS Pronunciation Audit for ReviewGame (Rule 17).

Scans targetWord, words[], and distractors[] in app.js for known English heteronyms
(words with identical spelling but different pronunciations depending on meaning/part of speech,
such as 'live'/'lives', 'read', 'wind', 'tear', 'bow', 'close', 'lead', 'record', 'present').
Flags any heteronym occurrence in the specified episode(s) so its contextual single-word
pronunciation is verified against `singleWordTtsMap` or a per-level `ttsOverrides` map.

Usage: python tools/audit_heteronyms.py [ep33 ep34 ep35 ...]
"""
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

HETERONYMS = {
    "live": "verb /lɪv/ ('Liv') vs. adj /laɪv/ ('live')",
    "lives": "verb /lɪvz/ (\"Liv's\") vs. noun /laɪvz/ ('lives')",
    "read": "present /riːd/ ('reed') vs. past /rɛd/ ('red')",
    "wind": "noun /wɪnd/ ('wind') vs. verb /waɪnd/ ('wined')",
    "bow": "noun /boʊ/ ('boh') vs. verb /baʊ/ ('bough')",
    "bows": "noun /boʊz/ vs. verb /baʊz/",
    "tear": "noun /tɪər/ ('teer') vs. verb /tɛər/ ('tare')",
    "tears": "noun /tɪərz/ ('teers') vs. verb /tɛərz/ ('tares')",
    "close": "verb /kloʊz/ ('cloze') vs. adj /kloʊs/ ('klohss')",
    "lead": "verb /liːd/ ('leed') vs. noun /lɛd/ ('led')",
    "leads": "verb /liːdz/ ('leeds') vs. noun /lɛdz/",
    "record": "noun /ˈrɛkərd/ vs. verb /rɪˈkɔːrd/",
    "present": "noun /ˈprɛzənt/ vs. verb /prɪˈzɛnt/",
    "row": "line/paddle /roʊ/ vs. argument /raʊ/",
    "use": "verb /juːz/ vs. noun /juːs/",
    "minute": "time /ˈmɪnɪt/ vs. tiny /maɪˈnjuːt/",
    "desert": "sand /ˈdɛzərt/ vs. leave /dɪˈzɜːrt/",
    "wound": "injury /wuːnd/ vs. past of wind /waʊnd/",
    "dove": "bird /dʌv/ vs. past of dive /doʊv/",
    "bass": "fish /bæs/ vs. music /beɪs/",
    "sow": "plant /soʊ/ vs. pig /saʊ/",
    "polish": "shine /ˈpɒlɪʃ/ vs. nationality /ˈpoʊlɪʃ/",
    "object": "thing /ˈɒbdʒɪkt/ vs. protest /əbˈdʒɛkt/",
    "produce": "veggies /ˈproʊduːs/ vs. make /prəˈduːs/",
    "content": "contents /ˈkɒntɛnt/ vs. happy /kənˈtɛnt/",
    "excuse": "verb /ɪkˈskjuːz/ vs. noun /ɪkˈskjuːs/",
}

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
text = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()

# Parse global singleWordTtsMap
global_map = {}
m_global = re.search(r'const singleWordTtsMap\s*=\s*\{(.*?)\};', text, re.DOTALL)
if m_global:
    for k, v in re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"', m_global.group(1)):
        global_map[k.lower()] = v

targets = set(sys.argv[1:])
ep_blocks = re.findall(r'(ep\d+):\s*\{[^\}]*?levels:\s*\[(.*?)\]\s*\r?\n\s*\}', text, re.DOTALL)

found = 0
for ep, body in ep_blocks:
    if targets and ep not in targets:
        continue
    for lvl_block in re.findall(r'\{((?:[^{}]|\{[^{}]*\})*?targetWord:(?:[^{}]|\{[^{}]*\})*?)\}', body, re.DOTALL):
        m_tw = re.search(r'targetWord:\s*"([^"]+)"', lvl_block)
        m_st = re.search(r'statement:\s*"([^"]+)"', lvl_block)
        m_ws = re.search(r'words:\s*\[([^\]]+)\]', lvl_block)
        m_ds = re.search(r'distractors:\s*\[([^\]]+)\]', lvl_block)
        if not m_tw or not m_st:
            continue
        tw = m_tw.group(1)
        st = m_st.group(1)
        tokens = [tw]
        if m_ws:
            tokens += re.findall(r'"([^"]+)"', m_ws.group(1))
        if m_ds:
            tokens += re.findall(r'"([^"]+)"', m_ds.group(1))

        # Check per-level ttsOverrides if present
        local_overrides = {}
        m_ov = re.search(r'ttsOverrides:\s*\{([^}]+)\}', lvl_block)
        if m_ov:
            for k, v in re.findall(r'["\']?([a-zA-Z]+)["\']?\s*:\s*"([^"]+)"', m_ov.group(1)):
                local_overrides[k.lower()] = v

        seen = set()
        for tok in tokens:
            low = tok.strip().lower()
            if low in HETERONYMS and low not in seen:
                seen.add(low)
                found += 1
                if low in local_overrides:
                    status = f"LEVEL OVERRIDE -> {local_overrides[low]!r}"
                elif low in global_map:
                    status = f"GLOBAL MAP -> {global_map[low]!r} (verify context!)"
                else:
                    status = "UNMAPPED (verify TTS pronunciation or add ttsOverrides!)"
                print(f"{ep:<5} {tw:<12} word={low:<10} [{status}] | \"{st}\" | {HETERONYMS[low]}")

print(f"\nHeteronym occurrences reviewed: {found}")
