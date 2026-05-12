import re

aliases = {
    '"أتلتيك بلباو"': '"أتلتيك بيلباو"',
    '"بنزيكا"': '"بنفيكا"',
    '"أولمبيك ليون"': '"ليون"',
    '"ريال سوسييداد"': '"ريال سوسيداد"',
    '"ريد بول سالزبورغ"': '"سالزبورغ"',
    '"باي ليفركوزن"': '"باير ليفركوزن"',
    '"ليفركوزن"': '"باير ليفركوزن"',
    '"نيوكاسل"': '"نيوكاسل يونايتد"',
    '"وست هام"': '"وست هام يونايتد"',
    '"بوروسيا مونشنغلادباخ"': '"مونشنغلادباخ"',
    '"سبورتينغ لشبونة"': '"سبورتينج"',
    '"فلامينغو"': '"فلامنغو"',
    '"أيندهوفن"': '"PSV أيندهوفن"',
    '"سانت إيتيان"': '"سان إتيان"',
    '"باوك"': '"PAOK"',
    '"الوداد"': '"الوداد الرياضي"',
    '"التررسانة"': '"الترسانة"'
}

new_clubs = {
    "إنبي": "43564",
    "إنتر ميامي": "266424",
    "بازل": "1926",
    "بارتيزان": "3131",
    "اتحاد الشرطة": "54593",
    "كوبيون بالوسيفو": "5344",
    "بني ياس": "36248",
    "هدرسفيلد": "25",
    "الوصل": "36247",
    "أندرلخت": "2901",
    "جينك": "2885",
    "الإمارات": "36244",
    "ميتييلاند": "1761",
    "غلطة سراي": "3061",
    "الرائد": "34316",
    "فنربخشة": "3015",
    "سالزبورغ": "2035"
}

# Fix kimya.js
with open('js/data/kimya.js', 'r', encoding='utf-8') as f:
    kimya_content = f.read()

for k, v in aliases.items():
    kimya_content = kimya_content.replace(k, v)

# Append to KIMYA_CLUBS
append_kimya = ""
for name, cid in new_clubs.items():
    append_kimya += f'  {{name:"{name}", logo:"https://api.sofascore.app/api/v1/team/{cid}/image"}},\n'

kimya_content = re.sub(r'\];\s*$', '', kimya_content)
kimya_content += append_kimya + '];\n'

with open('js/data/kimya.js', 'w', encoding='utf-8') as f:
    f.write(kimya_content)

# Fix logos.js
with open('js/data/logos.js', 'r', encoding='utf-8') as f:
    logos_content = f.read()

for k, v in aliases.items():
    logos_content = logos_content.replace(k, v)

# Append to CLUB_LOGOS
append_logos = ""
for name, cid in new_clubs.items():
    append_logos += f'  "{name}":"https://api.sofascore.app/api/v1/team/{cid}/image",\n'

logos_content = re.sub(r'\};\s*$', '', logos_content)
logos_content += append_logos + '};\n'

with open('js/data/logos.js', 'w', encoding='utf-8') as f:
    f.write(logos_content)

print("Applied missing clubs and aliases successfully.")
