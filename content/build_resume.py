#!/usr/bin/env python3
"""Build Nicholas Barker BOM Graduate Meteorologist Resume as .docx — v3 AUDITED + PANEL-PROOFED"""

from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

doc = Document()

for section in doc.sections:
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

style = doc.styles['Normal']
font = style.font
font.name = 'Calibri'
font.size = Pt(11)
font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)
pf = style.paragraph_format
pf.space_before = Pt(0)
pf.space_after = Pt(3)
pf.line_spacing = 1.08


def add_thin_line(doc):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), '4')
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), '999999')
    pBdr.append(bottom)
    pPr.append(pBdr)


def add_section_heading(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(2)
    run = p.add_run(text.upper())
    run.bold = True
    run.font.size = Pt(11)
    run.font.color.rgb = RGBColor(0x2C, 0x3E, 0x50)
    run.font.name = 'Calibri'
    add_thin_line(doc)


def add_subsection(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(2)
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(11)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)


def add_role_line(doc, org_title, location_dates):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(2)
    run1 = p.add_run(org_title)
    run1.bold = True
    run1.font.size = Pt(11)
    run1.font.name = 'Calibri'
    if location_dates:
        p.add_run('\n')
        run2 = p.add_run(location_dates)
        run2.font.size = Pt(10)
        run2.font.name = 'Calibri'
        run2.font.color.rgb = RGBColor(0x55, 0x55, 0x55)


def add_bullet(doc, text):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.left_indent = Cm(0.8)
    p.clear()
    run = p.add_run(text)
    run.font.size = Pt(10.5)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)


def add_body(doc, text, size=Pt(10.5)):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(1)
    p.paragraph_format.space_after = Pt(2)
    run = p.add_run(text)
    run.font.size = size
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)


def add_grade_line(doc, subject, grade):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.left_indent = Cm(0.5)
    run1 = p.add_run(subject)
    run1.font.size = Pt(10.5)
    run1.font.name = 'Calibri'
    padding = max(2, 58 - len(subject))
    run2 = p.add_run(' ' * padding + grade)
    run2.font.size = Pt(10.5)
    run2.font.name = 'Calibri'
    run2.font.color.rgb = RGBColor(0x2C, 0x3E, 0x50)


def add_needs_confirm(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.left_indent = Cm(0.8)
    run = p.add_run(f'[NEEDS CONFIRMATION: {text}]')
    run.font.size = Pt(10)
    run.font.name = 'Calibri'
    run.font.color.rgb = RGBColor(0xC0, 0x39, 0x2B)
    run.italic = True


# ============================================================
# HEADER
# ============================================================
name_p = doc.add_paragraph()
name_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
name_p.paragraph_format.space_after = Pt(2)
name_run = name_p.add_run('NICHOLAS BARKER')
name_run.bold = True
name_run.font.size = Pt(16)
name_run.font.name = 'Calibri'
name_run.font.color.rgb = RGBColor(0x2C, 0x3E, 0x50)

contact_p = doc.add_paragraph()
contact_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
contact_p.paragraph_format.space_before = Pt(0)
contact_p.paragraph_format.space_after = Pt(2)
run = contact_p.add_run('0437 190 891  |  nickb125@gmail.com  |  South Yarra, Melbourne VIC 3141')
run.font.size = Pt(10.5)
run.font.name = 'Calibri'

details_p = doc.add_paragraph()
details_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
details_p.paragraph_format.space_before = Pt(0)
details_p.paragraph_format.space_after = Pt(4)
run = details_p.add_run('Full Australian Driver\u2019s Licence  |  Available for 24/7 Shift Work  |  Willing to Relocate Australia-Wide')
run.font.size = Pt(10)
run.font.name = 'Calibri'
run.font.color.rgb = RGBColor(0x55, 0x55, 0x55)

add_thin_line(doc)

# ============================================================
# PROFESSIONAL SUMMARY
# ============================================================
add_section_heading(doc, 'Professional Summary')

add_body(doc,
    'Monash University graduate with a Bachelor of Science majoring in Atmospheric Science, '
    'with minors in Mathematics, Earth Science, and Astrophysics. Achieved a High Distinction '
    'in Dynamical Meteorology and Distinctions in Atmospheric Physics and Dynamics, Classical '
    'Physics, and Earth Atmosphere and Environment. Ten years of 24/7 rostered shift work '
    'including nights at Crown Casino Melbourne. Experience in Python, MATLAB, and RStudio '
    'used to analyse atmospheric datasets and model atmospheric phenomena during undergraduate '
    'studies.')

# ============================================================
# KEY SKILLS
# ============================================================
add_section_heading(doc, 'Key Skills')

add_subsection(doc, 'Meteorology and Atmospheric Science')
add_bullet(doc, 'Core subjects: Dynamical Meteorology (HD), Physical Meteorology, Tropical Meteorology, Climate Dynamics, Climate Science, Future Climates')
add_bullet(doc, 'Introduction to Atmospheric Physics and Dynamics (D), Earth Atmosphere and Environment (D)')
add_bullet(doc, 'Paleoclimatology, Environmental Problem Solving')
add_bullet(doc, 'Bureau of Meteorology Introduction to Meteorology Intensive Course (2017)')

add_subsection(doc, 'Data Analysis and Programming')
add_bullet(doc, 'Python, MATLAB, RStudio \u2014 used to analyse atmospheric datasets and model atmospheric phenomena')
add_bullet(doc, 'GIS coursework (Geographical Information Systems)')
add_bullet(doc, 'Collected and processed weather observations during field coursework (air pressure, temperature, humidity)')

add_subsection(doc, 'Operational Readiness and Service Delivery')
add_bullet(doc, '10 years of 24/7 rostered shift work including nights (Crown Casino Melbourne, 2016\u2013present)')
add_bullet(doc, '7+ years customer service experience engaging diverse audiences in fast-paced environments')
add_bullet(doc, 'Trained and taught new staff members in customer service')
add_bullet(doc, 'Current Working With Children Check')

# ============================================================
# RELEVANT PROJECTS
# ============================================================
add_section_heading(doc, 'Relevant Projects')

add_subsection(doc, 'Climate Science Field Investigation \u2014 Monash University')
add_bullet(doc, 'Worked in a small team collecting and processing observational data following a field trip, using meteorological instrumentation to measure air pressure, temperature, and humidity.')
add_bullet(doc, 'Analysed results to ensure the data was accurate.')
add_needs_confirm(doc, 'What was the deliverable \u2014 report, notebook, presentation?')

add_subsection(doc, 'Paleoclimatology Practical \u2014 Antarctic Ice Core Analysis \u2014 Monash University')
add_bullet(doc, 'Completed practical work involving analysis methods used to interpret isotopic data from Antarctic ice core samples, relating to greenhouse gas analysis.')
add_needs_confirm(doc, 'What was the deliverable?')

add_subsection(doc, 'Coursework Data Analysis (Python, MATLAB, RStudio) \u2014 Monash University')
add_bullet(doc, 'Used Python, MATLAB, and RStudio to analyse complex datasets and model atmospheric phenomena across multiple subjects.')
add_needs_confirm(doc, 'Can you name a specific dataset, assignment, or output?')

# ============================================================
# EXPERIENCE
# ============================================================
add_section_heading(doc, 'Experience')

add_role_line(doc,
    'Crown Casino Melbourne \u2014 Hospitality Team Member',
    'Melbourne  |  2016\u2013Present')
add_needs_confirm(doc, 'Still current?')
add_bullet(doc, 'Worked 24/7 rostered shifts including nights as a bartender and barista in a busy venue.')
add_bullet(doc, 'Trained and taught new staff members in customer service.')

add_role_line(doc,
    'Tennis Australia (Australian Open) \u2014 Courtesy Car Driver',
    'Melbourne  |  2020\u2013Present')
add_needs_confirm(doc, 'Still current? Seasonal?')
add_bullet(doc, 'Applied time management strategies to ensure punctual and reliable transport of players and corporate sponsors to games and events.')
add_bullet(doc, 'Interacted with players and staff in a respectful and helpful manner.')

add_role_line(doc,
    'Tennis Coach \u2014 Junior Tennis',
    '')
add_needs_confirm(doc, 'Club/organisation name and dates?')
add_bullet(doc, 'Completed a Tennis Community Coach Course.')
add_bullet(doc, 'Teaching kids how to play tennis.')

# ============================================================
# EDUCATION
# ============================================================
add_section_heading(doc, 'Education')

add_subsection(doc, 'Bachelor of Science \u2014 Monash University (2023)')
add_body(doc, 'Major: Atmospheric Science    |    Minors: Mathematics, Earth Science, Astrophysics')

p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(6)
p.paragraph_format.space_after = Pt(2)
run = p.add_run('Key Subjects and Grades:')
run.bold = True
run.font.size = Pt(10.5)
run.font.name = 'Calibri'

grades = [
    ('Dynamical Meteorology', 'High Distinction (81)'),
    ('Introduction to Atmospheric Physics and Dynamics', 'Distinction (70)'),
    ('Earth Atmosphere and Environment', 'Distinction'),
    ('Classical Physics and Relativity', 'Distinction'),
    ('Climate Dynamics', 'Credit'),
    ('Climate Science', 'Credit'),
    ('Astronomy', 'Credit'),
    ('Scientific Practice and Communication', 'Credit'),
]
for subj, grade in grades:
    add_grade_line(doc, subj, grade)

add_body(doc,
    'Additional subjects: Physical Meteorology, Tropical Meteorology, Differential Equations with '
    'Modelling, Linear Algebra with Applications, Multivariable Calculus, Paleoclimatology, GIS, '
    'Future Climates, Environmental Problem Solving, Astrophysics',
    size=Pt(10))

add_subsection(doc, 'Bureau of Meteorology \u2014 Introduction to Meteorology')
add_body(doc, '2-day Intensive Course, 2017')

add_subsection(doc, 'Geelong Grammar School')
add_body(doc, 'VCE: Physics, Chemistry, Mathematical Methods, Specialist Mathematics, Further Mathematics')
add_body(doc, 'ATAR: 92.85')

# ============================================================
# ADDITIONAL
# ============================================================
add_section_heading(doc, 'Additional')

add_bullet(doc, 'Marathon runner: completed the Melbourne Marathon and Sydney Marathon.')
add_needs_confirm(doc, 'How many times Melbourne?')
add_bullet(doc, 'Pier to Pub participant (10+ years), Lorne.')
add_bullet(doc, 'Competitive tennis: Geelong Grammar First Tennis Team, Monash University Tennis Team, Melbourne Park.')

# ============================================================
# REFEREES
# ============================================================
add_section_heading(doc, 'Referees')
add_body(doc, 'Available on request.')
add_needs_confirm(doc, 'Can you provide one academic and one workplace referee?')

# ============================================================
# SAVE
# ============================================================
output_path = '/home/DaBarkle/Desktop/Nick Assets/Nicholas_Barker_BOM_Graduate_Meteorologist_Resume.docx'
doc.save(output_path)
print(f'Resume saved to: {output_path}')
