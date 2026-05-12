import re
import io

with open('js/data/kimya.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the KIMYA_CLUBS array
match = re.search(r'const KIMYA_CLUBS = \[\n(.*?)\n\];', content, re.DOTALL)
if not match:
    print("Could not find KIMYA_CLUBS")
else:
    entries = match.group(1).splitlines()
    
    # Iterate backwards to keep the last occurrence
    seen = set()
    deduped = []
    
    for line in reversed(entries):
        # extract name
        name_match = re.search(r'name:\s*\"(.*?)\"', line)
        if name_match:
            name = name_match.group(1)
            if name not in seen:
                seen.add(name)
                deduped.append(line)
        else:
            # Maybe just keep it if no name found
            deduped.append(line)
            
    deduped.reverse() # put it back in order
    
    new_array = 'const KIMYA_CLUBS = [\n' + '\n'.join(deduped) + '\n];'
    new_content = content[:match.start()] + new_array + content[match.end():]
    
    with open('js/data/kimya.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("Deduplicated KIMYA_CLUBS successfully.")
