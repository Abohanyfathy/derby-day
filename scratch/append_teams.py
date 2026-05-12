import re

def clean_lines(lines):
    new_lines = []
    for line in lines:
        if '"الاسماعيلي 42366' in line:
            new_lines.append('  "الاسماعيلي":"https://api.sofascore.app/api/v1/team/42366/image",\n')
            new_lines.append('  "أبوقير للأسمدة":"https://api.sofascore.app/api/v1/team/276648/image",\n')
        elif '"Germain - باريس سان جيرمان"' in line:
            new_lines.append('  "باريس سان جيرمان":"https://api.sofascore.app/api/v1/team/1644/image",\n')
        elif 'name:"الاسماعيلي 42366' in line:
            new_lines.append('  {name:"الاسماعيلي", logo:"https://api.sofascore.app/api/v1/team/42366/image"},\n')
            new_lines.append('  {name:"أبوقير للأسمدة", logo:"https://api.sofascore.app/api/v1/team/276648/image"},\n')
        elif 'name:"Germain - باريس سان جيرمان"' in line:
            new_lines.append('  {name:"باريس سان جيرمان", logo:"https://api.sofascore.app/api/v1/team/1644/image"},\n')
        else:
            new_lines.append(line)
    return new_lines

with open("scratch/parse_teams.js", "r", encoding="utf-8") as f:
    text = f.read()

parts = text.split("// KIMYA.JS APPEND:\n")
logos_append = parts[0].replace("// LOGOS.JS APPEND:\n", "")
kimya_append = parts[1]

logos_append_lines = clean_lines(logos_append.splitlines(True))
kimya_append_lines = clean_lines(kimya_append.splitlines(True))

with open("js/data/logos.js", "r", encoding="utf-8") as f:
    logos_content = f.read()

logos_content = re.sub(r"};\s*$", "", logos_content)
logos_content += "".join(logos_append_lines) + "\n};\n"

with open("js/data/logos.js", "w", encoding="utf-8") as f:
    f.write(logos_content)

with open("js/data/kimya.js", "r", encoding="utf-8") as f:
    kimya_content = f.read()

kimya_content = re.sub(r"];\s*$", "", kimya_content)
kimya_content += "".join(kimya_append_lines) + "\n];\n"

with open("js/data/kimya.js", "w", encoding="utf-8") as f:
    f.write(kimya_content)

print("Appended successfully.")
