"""Aggiorna la pagina «Chi sono» (IT e EN) con la documentazione del 9/12/2026.

Aggiunge: profilo più ampio, numeri, nove tappe del percorso, albo
FondoFormazione e altre certificazioni, ruolo corretto in Da' Voce.
"""
from pathlib import Path

RADICE = Path.cwd()

BLOCO_PATH_IT = '''<ol class="percorso">
      <li><span class="quando">2018–2023 · Roma</span><b>Gaynet APS, web editor e formatore</b><p>Ho curato il sito, i contenuti e i social dell’associazione, e ho condotto formazione su comunicazione e inclusione.</p></li>
      <li><span class="quando">2022–2023 · Roma</span><b>Gruppo Giovani di Gaynet</b><p>Ho ideato e condotto un ciclo di laboratori su identità, diversità culturale, genere e inclusione, con storytelling, giochi di ruolo e discussioni guidate, aggiustando i contenuti in base ai riscontri del gruppo.</p></li>
      <li><span class="quando">2023 · Sofia</span><b>MESIS, Training of Trainers</b><p>Cinque giorni di formazione per formatori, in inglese, nel progetto europeo Erasmus+ Sport che promuove comunità sportive inclusive rispetto a orientamento sessuale e identità di genere, attraverso l’educazione allo sport.</p></li>
      <li><span class="quando">2023–2024 · Roma</span><b>Servizio Civile Universale, AICS</b><p>Amministrazione, gestione dei social e creazione di contenuti.</p></li>
      <li><span class="quando">2024 · Lubiana</span><b>MESIS, sessioni per formatori</b><p>Con AiCS e Športno Društvo Out ho progettato e condotto le sessioni di formazione per formatori, adattando contenuti e attività al contesto sloveno e facilitando laboratori esperienziali e apprendimento tra pari.</p></li>
      <li><span class="quando">2024–2025 · online</span><b>Tutor a TutorNow</b><p>Lezioni individuali, anche con studenti con DSA e BES.</p></li>
      <li><span class="quando">Dal 2024 · Roma</span><b>Formatore DEI freelance con Prassi e Ricerca</b><p>Formazione su diversità, equità e inclusione per scuole e associazioni. Nel 2024 e nel 2025 ho curato anche la grafica dei materiali.</p></li>
      <li><span class="quando">2025 · online</span><b>IGLYO, Global Online Activist Academy</b><p>Come mentor ho accompagnato quattro team di giovani attiviste e attivisti per i diritti umani nel definire obiettivi, tempi e ruoli, mediando i conflitti e coordinandomi con lo staff internazionale.</p></li>
      <li><span class="quando">2025 · Roma</span><b>Una scuola grande come il mondo</b><p>38 ore di laboratori nelle scuole medie dell’IC Salacone, con Prassi e Ricerca e ARCI Solidarietà: moduli su intercultura e inclusione e un laboratorio di sport inclusivo in ogni classe, concordato con i docenti. Con 5 ore di eventi ho raggiunto circa 400 studenti.</p></li>
      <li><span class="quando">2025 · online</span><b>Time Vision, comunicazione della sostenibilità</b><p>40 ore sulla comunicazione della rendicontazione di sostenibilità: gli standard ESRS e GRI, il greenwashing, il design dei report. Contenuti progettati da me per 20 persone in cerca di lavoro.</p></li>
      <li><span class="quando">Dal 2025 · Roma</span><b>Futura, Accademia dei Test</b><p>Lezioni individuali online per il test di Medicina: oltre 40 studenti, anche con DSA e BES. Uso il metodo maieutico, un curricolo a spirale e esercitazioni che curo io.</p></li>
      <li><span class="quando">2026 · online</span><b>Edulia, IIS Manthoné</b><p>Formatore del corso «AI per l’innovazione: progetti e applicazioni»: 18 ore in 6 incontri per i docenti, sull’uso pratico dell’intelligenza artificiale a scuola.</p></li>
      <li><span class="quando">Oggi · Roma</span><b>Team operativo di Gaynet APS</b><p>Area Servizi e Comunicazione: graphic design, social media marketing e gestione dei social, comprese campagne Meta a pagamento.</p></li>
      <li><span class="quando">In pausa · remoto</span><b>Fractional Manager, 42Skills</b><p>Ho seguito clienti su organizzazione e gestione. In questo momento l’incarico è fermo.</p></li>
      <li><span class="quando">Dal 2026 · Roma</span><b>Scienze dell’Educazione, Università Roma Tre</b><p>Laurea triennale a distanza, per lavorare come educatore socio-pedagogico e, più avanti, nella ricerca.</p></li>
    </ol>'''

BLOCO_PATH_EN = '''<ol class="percorso">
      <li><span class="quando">2018–2023 · Rome</span><b>Gaynet APS, web editor and trainer</b><p>I looked after the website, the content and the social channels of the association, and ran training on communication and inclusion.</p></li>
      <li><span class="quando">2022–2023 · Rome</span><b>Gaynet youth group</b><p>I designed and led a series of workshops on identity, cultural diversity, gender and inclusion, with storytelling, role play and guided discussion, and changed the content as the group gave feedback.</p></li>
      <li><span class="quando">2023 · Sofia</span><b>MESIS, Training of Trainers</b><p>Five days of training for trainers, in English, in the Erasmus+ Sport project that builds sport communities inclusive of sexual orientation and gender identity through sport education.</p></li>
      <li><span class="quando">2023–2024 · Rome</span><b>Universal Civic Service, AICS</b><p>Administration, social media management and content creation.</p></li>
      <li><span class="quando">2024 · Ljubljana</span><b>MESIS, trainer sessions</b><p>With AiCS and Športno Društvo Out I designed and led the trainer sessions, adapting content and activities to the Slovenian context and facilitating experiential workshops and peer learning.</p></li>
      <li><span class="quando">2024–2025 · online</span><b>Tutor at TutorNow</b><p>One-to-one lessons, also with students with specific learning difficulties.</p></li>
      <li><span class="quando">Since 2024 · Rome</span><b>Freelance DEI trainer with Prassi e Ricerca</b><p>Training on diversity, equity and inclusion for schools and associations. In 2024 and 2025 I also designed the graphics of the materials.</p></li>
      <li><span class="quando">2025 · online</span><b>IGLYO, Global Online Activist Academy</b><p>As a mentor I supported four teams of young human rights activists to set goals, timing and roles, mediating conflict and working with the international staff.</p></li>
      <li><span class="quando">2025 · Rome</span><b>Una scuola grande come il mondo</b><p>38 hours of workshops in the lower secondary school IC Salacone, with Prassi e Ricerca and ARCI Solidarietà: modules on intercultural dialogue and inclusion, and one inclusive sport workshop in every class, agreed with the teachers. With 5 hours of events I reached around 400 students.</p></li>
      <li><span class="quando">2025 · online</span><b>Time Vision, sustainability communication</b><p>40 hours on communicating sustainability reporting: the ESRS and GRI standards, greenwashing, report design. I designed the content, for 20 jobseekers.</p></li>
      <li><span class="quando">Since 2025 · Rome</span><b>Futura, Accademia dei Test</b><p>One-to-one online lessons for the medical school admission test: over 40 students, also with specific learning difficulties. I use the maieutic method, a spiral curriculum and exercises I write myself.</p></li>
      <li><span class="quando">2026 · online</span><b>Edulia, IIS Manthoné</b><p>Trainer of the course “AI for innovation: projects and applications”: 18 hours in 6 meetings for teachers, on the practical use of artificial intelligence at school.</p></li>
      <li><span class="quando">Today · Rome</span><b>Gaynet APS operations team</b><p>Services and Communication: graphic design, social media marketing and social channel management, including paid Meta campaigns.</p></li>
      <li><span class="quando">On hold · remote</span><b>Fractional Manager, 42Skills</b><p>I worked with clients on organisation and management. The role is on hold at the moment.</p></li>
      <li><span class="quando">Since 2026 · Rome</span><b>Education Sciences, Roma Tre University</b><p>Bachelor’s degree, online, to work as a socio-pedagogical educator and, later, in research.</p></li>
    </ol>'''

NUMERI_IT = '''<section class="wrap blocco" aria-labelledby="t-numeri">
    <h2 id="t-numeri">I numeri</h2>
    <ul class="numeri">
      <li><b>1.000+</b><span>ore di docenza dal 2018</span></li>
      <li><b>400</b><span>studenti delle medie raggiunti con «Una scuola grande come il mondo»</span></li>
      <li><b>≈1 mln</b><span>visualizzazioni sui canali di Gaynet e Da’ Voce al Rispetto</span></li>
      <li><b>40+</b><span>studenti preparati al test di Medicina con Futura</span></li>
    </ul>
  </section>

  '''

NUMERI_EN = '''<section class="wrap blocco" aria-labelledby="t-numeri">
    <h2 id="t-numeri">The numbers</h2>
    <ul class="numeri">
      <li><b>1,000+</b><span>hours of teaching since 2018</span></li>
      <li><b>400</b><span>middle-school students reached with “Una scuola grande come il mondo”</span></li>
      <li><b>≈1 m</b><span>views on the Gaynet and Da’ Voce al Rispetto channels</span></li>
      <li><b>40+</b><span>students prepared for the medical school admission test with Futura</span></li>
    </ul>
  </section>

  '''

BLOCO_BREVE_IT = '''<section class="wrap blocco" aria-labelledby="t-breve">
    <h2 id="t-breve">In breve</h2>
    <p class="intro">Sono formatore, progettista didattico e comunicatore. Da un lato progetto e conduco laboratori su inclusione, diversità e cittadinanza attiva. Dall’altro curo identità visive, campagne e materiali per il terzo settore e i progetti culturali.</p>
    <p class="intro">Il mio percorso è misto: la qualifica di formatore EQF 6 della Regione Lazio, la mediazione interculturale, la gestione di progetti, la grafica e la scrittura. Così posso seguire un progetto dall’idea al materiale stampato, o dal bando al laboratorio in classe.</p>
    <p class="intro">Dal 2018 ho superato le 1.000 ore di docenza, in italiano e in inglese, con persone di età e background molto diversi. Ho formato a Sofia e a Lubiana, e online con team di quattro paesi.</p>
    <p class="intro">Studio Scienze dell’Educazione all’Università Roma Tre.</p>
  </section>

  '''

BLOCO_BREVE_EN = '''<section class="wrap blocco" aria-labelledby="t-breve">
    <h2 id="t-breve">In short</h2>
    <p class="intro">I am a trainer, an instructional designer and a communicator. On one side I design and run workshops on inclusion, diversity and active citizenship. On the other I make visual identities, campaigns and materials for non-profits and cultural projects.</p>
    <p class="intro">My path is mixed: an EQF 6 trainer qualification from the Lazio Region, intercultural mediation, project management, graphic design and writing. So I can follow a project from the idea to the printed piece, or from the funding call to the classroom.</p>
    <p class="intro">Since 2018 I have taught over 1,000 hours, in Italian and in English, with people of very different ages and backgrounds. I have trained in Sofia and Ljubljana, and online with teams from four countries.</p>
    <p class="intro">I am studying Education Sciences at Roma Tre University.</p>
  </section>

  '''

QUAL_IT = '''<section class="wrap blocco" aria-labelledby="t-qual">
    <h2 id="t-qual">Le qualifiche</h2>
    <ul class="elenco">
      <li>Formatore e facilitatore dei processi di apprendimento, qualifica di livello EQF 6 della Regione Lazio, conseguita con il percorso FQTS di ENAIP</li>
      <li>Individuatore delle competenze e Valutatore delle evidenze, qualifiche della Regione Lazio</li>
      <li>Iscritto all’Albo Nazionale Docenti di FondoFormazione (2026): livello Esperto in metodologie didattiche e formazione dei formatori; qualificato anche in competenze trasversali, gestione e organizzazione, sostenibilità e rendicontazione ESG</li>
      <li>Mediazione interculturale, BeCurious</li>
      <li>Social Change Manager, POLIMI Graduate School of Management</li>
      <li>Train the Trainer, LinkedIn Learning</li>
      <li>Iscritto all’albo docenti di 24ORE Business School</li>
      <li>Inglese certificato Cambridge C1</li>
    </ul>
    <p class="nota-cert">Altre certificazioni: Project Management (UCI e IBM), Graphic Design (CalArts), Enterprise Design Thinking (IBM), Copywriting.</p>
  </section>'''

QUAL_EN = '''<section class="wrap blocco" aria-labelledby="t-qual">
    <h2 id="t-qual">Qualifications</h2>
    <ul class="elenco">
      <li>Trainer and learning process facilitator, EQF level 6 of the Lazio Region, through the FQTS course by ENAIP</li>
      <li>Competence identifier and Evidence assessor, Lazio Region qualifications</li>
      <li>Listed in the National Register of Trainers of FondoFormazione (2026): expert level in teaching methods and train-the-trainer; also qualified in transversal skills, management and organisation, and sustainability and ESG reporting</li>
      <li>Intercultural mediation, BeCurious</li>
      <li>Social Change Manager, POLIMI Graduate School of Management</li>
      <li>Train the Trainer, LinkedIn Learning</li>
      <li>Member of the 24ORE Business School teaching board</li>
      <li>English certificate Cambridge C1</li>
    </ul>
    <p class="nota-cert">Other certificates: Project Management (UCI and IBM), Graphic Design (CalArts), Enterprise Design Thinking (IBM), Copywriting.</p>
  </section>'''

CSS = '''
/* numeri e note della pagina Chi sono */
.numeri{list-style:none;display:grid;gap:18px;padding:0;margin:28px 0 0}
@media (min-width:720px){.numeri{grid-template-columns:repeat(2,1fr)}}
.numeri li{background:var(--t1);border-radius:14px;padding:20px 22px}
.numeri b{display:block;font-family:var(--titoli);font-size:34px;line-height:1.1;color:var(--terracotta)}
.numeri span{display:block;margin-top:6px;color:var(--tenue);font-size:15px}
:root[data-theme="dark"] .numeri b{color:var(--senape)}
.nota-cert{color:var(--tenue);font-size:15px;margin:16px 0 0;max-width:70ch}
@media print{.numeri li{background:none;border:1px solid #999}}
'''


def sezione(s, ancoraggio):
    inizio = s.find(ancoraggio)
    if inizio < 0:
        raise SystemExit("sezione non trovata: " + ancoraggio)
    fine = s.find("</section>", inizio) + len("</section>")
    return inizio, fine


def css():
    p = RADICE / "css" / "style.css"
    s = p.read_text(encoding="utf-8")
    if "numeri e note della pagina" in s:
        raise SystemExit("css già presente")
    p.write_text(s.rstrip() + chr(10) + CSS, encoding="utf-8")


def costruisci(nome, breve, numeri, percorso, qual, lead_nuovo, descrizione, davoce_nuovo):
    s = (RADICE / nome).read_text(encoding="utf-8")
    a, b = sezione(s, '<section class="wrap blocco" aria-labelledby="t-breve">')
    s = s[:a] + breve + s[b:].lstrip()
    a, b = sezione(s, '<section class="wrap blocco" aria-labelledby="t-percorso">')
    inner_start = s.find('<ol class="percorso">', a)
    inner_end = s.find("</ol>", inner_start) + len("</ol>")
    s = s[:inner_start] + percorso + s[inner_end:]
    a, b = sezione(s, '<section class="wrap blocco" aria-labelledby="t-qual">')
    s = s[:a] + qual + s[b:]
    inizio = s.find('<p class="lead">')
    fine = s.find("</p>", inizio) + 4
    if inizio < 0 or fine < 4:
        raise SystemExit("lead non trovato: " + nome)
    s = s[:inizio] + lead_nuovo + s[fine:]
    righe = s.split(chr(10))
    for i, riga in enumerate(righe):
        if riga.startswith('<meta name="description"') or riga.startswith('<meta property="og:description"'):
            inizio_c = riga.find('content="')
            fine_c = riga.find('">', inizio_c)
            righe[i] = riga[:inizio_c] + 'content="' + descrizione + riga[fine_c:]
    s = chr(10).join(righe)
    ruolo = ('cofondatore e direttore creativo', 'co-founder and creative director')
    for vecchio in ruolo:
        if vecchio in s:
            s = s.replace(vecchio, davoce_nuovo, 1)
            break
    else:
        raise SystemExit("ruolo Da' Voce non trovato: " + nome)
    a, b = sezione(s, '<section class="wrap blocco" aria-labelledby="t-breve">')
    s = s[:b] + chr(10) + chr(10) + "  " + numeri.rstrip() + chr(10) + s[b:]
    (RADICE / nome).write_text(s, encoding="utf-8")


if __name__ == "__main__":
    costruisci(
        "chi-sono.html",
        BLOCO_BREVE_IT, NUMERI_IT, BLOCO_PATH_IT, QUAL_IT,
        '<p class="lead">Formatore, progettista didattico e comunicatore a Roma. Dal 2018 lavoro con scuole, associazioni, enti di formazione e reti europee su inclusione, diversità e comunicazione. In aula parto da un’esperienza concreta; sulla carta e sullo schermo parto da chi deve leggere.</p>',
        'Chi è Aldo Dadone: formatore, progettista didattico e comunicatore a Roma. Percorso dal 2018, qualifiche, metodo di lavoro e numeri.',
        'cofondatore e responsabile dei contenuti social: testi, piano editoriale e campagne',
    )
    costruisci(
        "en/chi-sono.html",
        BLOCO_BREVE_EN, NUMERI_EN, BLOCO_PATH_EN, QUAL_EN,
        '<p class="lead">A trainer, instructional designer and communicator in Rome. Since 2018 I have worked with schools, associations, training providers and European networks on inclusion, diversity and communication. In the classroom I start from a real experience; on paper and on screen I start from the people who have to read.</p>',
        'Who Aldo Dadone is: a trainer, instructional designer and communicator in Rome. Path since 2018, qualifications, way of working and numbers.',
        'co-founder and responsible for the social content: texts, editorial plan and campaigns',
    )
    css()
    print("fatto")
