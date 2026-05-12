import re
import json

def find_players_without_ids(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # This is a bit tricky because it's JS, not JSON.
    # But the structure is fairly consistent.
    # I'll look for objects { ... } that contain 'name:' and 'pos:' but NOT 'id:'.
    
    # Let's find all blocks that look like player objects.
    # Usually they start with { and end with } and are inside the rows array.
    
    # I'll use a more robust way: extract the TS_QUESTIONS array.
    # Since it's valid JS but maybe not valid JSON (trailing commas, etc.),
    # I'll use regex to find objects that have 'name:' and check for 'id:'.
    
    # Find all occurrences of player objects. 
    blocks = re.findall(r'\{[^{}]+\}', content)
    
    names_with_ids = {} # name -> set of ids
    names_without_ids = set()
    
    with open('debug_players.txt', 'w', encoding='utf-8') as dbg:
        for block in blocks:
            if 'name:' in block and 'pos:' in block:
                name_match = re.search(r'name:\s*"(.*?)"', block)
                if name_match:
                    name = name_match.group(1)
                    if 'id:' not in block:
                        dbg.write(f"NAME: {name}\nBLOCK: {block}\n---\n")
                        names_without_ids.add(name)
                    id_match = re.search(r'id:\s*(\d+)', block)
                    if id_match:
                        if name not in names_with_ids:
                            names_with_ids[name] = set()
                        names_with_ids[name].add(id_match.group(1))
    
    # We want to report names that are in names_without_ids.
    # We can also distinguish between those who NEVER have an ID and those who have it sometimes.
    
    inconsistent = []
    never_id = []
    
    for name in names_without_ids:
        if name in names_with_ids:
            inconsistent.append(f"{name} (موجود بـ ID: {', '.join(names_with_ids[name])})")
        else:
            never_id.append(name)
            
    with open('missing_ids_report.txt', 'w', encoding='utf-8') as out:
        out.write("أسماء تظهر بدون ID في بعض الأماكن ولديها ID في أماكن أخرى (تحتاج توحيد):\n")
        for item in sorted(inconsistent):
            out.write("- " + item + "\n")
        out.write("\nأسماء ليس لها ID نهائياً في الملف:\n")
        for item in sorted(never_id):
            out.write("- " + item + "\n")
            
    print("Done. Results in missing_ids_report.txt")
    return list(names_without_ids)

if __name__ == "__main__":
    file_path = r'c:\Users\aboha\.gemini\antigravity\scratch\derby-day\js\data\tashkila.js'
    missing_ids = find_players_without_ids(file_path)
    with open('missing_ids.txt', 'w', encoding='utf-8') as out:
        out.write("Players without IDs:\n")
        for name in sorted(missing_ids):
            out.write(name + "\n")
    print("Done. Results in missing_ids.txt")
