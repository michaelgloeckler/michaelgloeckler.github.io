const scholarURL = 'https://scholar.google.com/citations?user=k0v3AFMAAAAJ&hl=en';
const publicationsData = [
  {
    id:'scope', year:2026, venue:'arXiv preprint',
    title:'SCoPE: Leveraging Search and Confirmatory Patterns in Eye-Gaze Improves Gaze-Guided Medical Image Analysis',
    authors:'Michael Glöckler, Hannah Kniesel, Xi Wang, and Timo Ropinski', image:'scope-teaser.webp',
    description:'Finding-conditioned scanpath prediction with separate search and confirmatory fixation patterns.',
    project:'scope/index.html', local:true, links:[['https://arxiv.org/abs/2612.00189','arXiv'],[null,'Code (soon)']]
  },
  {
    id:'xglass', year:2026, venue:'WACV 2027',
    title:'XGLASS: X-Ray, Gaze and Language Assisted Slice Sequencing for CT Volumes',
    authors:'Michael Glöckler and Timo Ropinski', image:'pipeline.webp',
    description:'Disease-conditioned CT slice selection using radiologist gaze priors from chest X-rays.',
    project:'xglass/index.html', local:true,
    links:[['https://arxiv.org/abs/2610.26255','arXiv'],['https://github.com/michaelgloeckler/XGLASS','Code'],['https://huggingface.co/MichaelGlo/XGLASS','Model']]
  },
  {
    id:'survey', year:2025, venue:'IEEE Transactions on Visualization and Computer Graphics, 31(10), 9464–9483',
    title:'A Survey on Quality Metrics for Text-to-Image Generation',
    authors:'Sebastian Hartwig, Dominik Engel, Leon Sick, Hannah Kniesel, Tristan Payer, Poonam Poonam, Michael Glöckler, Alex Bäuerle, and Timo Ropinski',
    image:'survey.webp', description:'A taxonomy of text-to-image evaluation metrics, benchmarks, and practical evaluation guidelines.',
    project:'https://huggingface.co/spaces/kopetri/text-to-image-evaluation',
    links:[['https://arxiv.org/abs/2403.11821','arXiv'],['https://doi.org/10.1109/TVCG.2025.3585077','DOI']]
  },
  {
    id:'scrolling', year:2023, venue:'MobileHCI · Proceedings of the ACM on Human-Computer Interaction, 7(MHCI)',
    title:'The Loop and Reasons to Break It: Investigating Infinite Scrolling Behaviour in Social Media Applications and Reasons to Stop',
    authors:'Jan Ole Rixen, Luca-Maxim Meinhardt, Michael Glöckler, Marius-Lukas Ziegenbein, Anna Schlothauer, Mark Colley, Enrico Rukzio, and Jan Gugenheimer',
    image:'scrolling.webp', description:'A field study of infinite scrolling and the contextual reasons people leave social media sessions.',
    links:[['https://doi.org/10.1145/3604275','DOI']]
  }
];
