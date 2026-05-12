import re

updates = {
    '"الإسماعيلي"': '42366',
    '"الاسماعيلي"': '42366',
    '"الإمارات"': '47466',
    '"الامارات"': '47466',
    '"الوصل"': '47674',
    '"الوصل الاماراتي"': '47674',
    '"إنتر ميامي"': '337602',
    '"انتر ميامي"': '337602',
    '"فنربخشة"': '3052',
    '"غلطة سراي"': '3061',
    '"حالاتا سراي"': '3061',
    '"بيشكتاش"': '3050'
}

# Add Aliases to kimya.js
with open('js/data/kimya.js', 'r', encoding='utf-8') as f:
    kimya_content = f.read()

# For kimya, it's an array of objects. We just append or replace them.
kimya_clubs_match = re.search(r'const KIMYA_CLUBS = (\[.*?\]);', kimya_content, re.DOTALL)
if kimya_clubs_match:
    # First, let's just append the ones we want to enforce to the end of the array.
    # Since find() searches from beginning, wait, my dedup script kept the LAST ones.
    # But now find() is just a normal find() which gets the FIRST match.
    # Oh! Wait. My dedup script actually cleaned the array so there are no duplicates.
    # But when I append to the bottom, the newly appended ones will be at the bottom, so find() won't reach them if there is a duplicate at the top!
    # Let's remove the existing ones first!
    
    # Let's parse all lines
    entries = kimya_clubs_match.group(1).splitlines()
    new_entries = []
    
    for line in entries:
        skip = False
        for k in updates.keys():
            if f'name:{k}' in line:
                skip = True
                break
        if not skip:
            new_entries.append(line)
            
    # Now append the updated ones
    for name, cid in updates.items():
        name_clean = name.replace('"', '')
        new_entries.append(f'  {{name:"{name_clean}", logo:"https://api.sofascore.app/api/v1/team/{cid}/image"}},')
        
    new_array = 'const KIMYA_CLUBS = [\n' + '\n'.join(new_entries) + '\n];'
    kimya_content = kimya_content[:kimya_clubs_match.start()] + new_array + kimya_content[kimya_clubs_match.end():]
    
    with open('js/data/kimya.js', 'w', encoding='utf-8') as f:
        f.write(kimya_content)


# Add Aliases to logos.js
with open('js/data/logos.js', 'r', encoding='utf-8') as f:
    logos_content = f.read()

logos_dict_match = re.search(r'const CLUB_LOGOS = (\{.*?\});', logos_content, re.DOTALL)
if logos_dict_match:
    entries = logos_dict_match.group(1).splitlines()
    new_entries = []
    
    for line in entries:
        skip = False
        for k in updates.keys():
            if f'{k}:' in line:
                skip = True
                break
        if not skip:
            new_entries.append(line)
            
    # Now append the updated ones
    for name, cid in updates.items():
        new_entries.append(f'  {name}:"https://api.sofascore.app/api/v1/team/{cid}/image",')
        
    new_dict = 'const CLUB_LOGOS = {\n' + '\n'.join(new_entries) + '\n};'
    logos_content = logos_content[:logos_dict_match.start()] + new_dict + logos_content[logos_dict_match.end():]
    
    with open('js/data/logos.js', 'w', encoding='utf-8') as f:
        f.write(logos_content)

print("Updates applied to logos.js and kimya.js")
