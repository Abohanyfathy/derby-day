import re

with open('js/data/kimya.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract PLAYER_CLUBS
player_clubs_match = re.search(r'const PLAYER_CLUBS = (\{.*?\});', content, re.DOTALL)
pc_str = player_clubs_match.group(1)
arrays = re.findall(r'\[(.*?)\]', pc_str)
all_clubs_needed = set()
for arr in arrays:
    clubs = re.findall(r'\"(.*?)\"', arr)
    for c in clubs:
        all_clubs_needed.add(c)

# Extract KIMYA_CLUBS
kimya_clubs_match = re.search(r'const KIMYA_CLUBS = (\[.*?\]);', content, re.DOTALL)
kc_str = kimya_clubs_match.group(1)
clubs_in_kc = set(re.findall(r'name:\"(.*?)\"', kc_str))

missing = all_clubs_needed - clubs_in_kc

with open('scratch/missing.txt', 'w', encoding='utf-8') as f:
    for m in missing:
        f.write(m + '\n')
