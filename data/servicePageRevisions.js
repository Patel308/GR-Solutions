import { panelPriceBands, repairPriceBands } from './pricing';

// Price bands by size group: 0 = 32–43 inch, 1 = 44–55 inch, 2 = 56 inch and above.
const repairBand = (fault, size) => repairPriceBands.find((row) => row.fault === fault).bands[size].replace(' - ', '–');
const panelBand = (type, size) => panelPriceBands.find((row) => row.fault === `${type} panel replacement`).bands[size].replace(' - ', '–');

// Editorial revisions for the nine highly repetitive URLs in the indexing report.
// Keep diagnostic advice conditional: these are not invented customer jobs or
// claims about the prevalence of faults in a particular neighbourhood.
// An entry changed later carries its own `reviewedAt`; both feed the sitemap <lastmod>.
export const serviceContentReviewedAt = '2026-10-25';

export const servicePageRevisions = {
  'toshiba-tv-repair-delhi': {
    answer: 'GR Solution provides independent Toshiba TV repair in Delhi from its New Kondli base. The visit starts by identifying the television and separating a screen fault from a source or startup problem. LED, UHD, QLED and smart models can need different parts even when the symptoms look alike.',
    sections: [
      {
        heading: 'Identify the Toshiba before choosing a repair',
        paragraphs: [
          'A Toshiba badge does not identify the operating system or the display assembly. Look for the complete product code on the rear label or in the settings menu; a purchase invoice can help when the television is difficult to reach. Photograph the label without pulling a wall-mounted screen forward. The code lets the technician check compatibility rather than arriving with a board chosen only by screen size.',
          'Tell us what still responds. A working volume indicator with a missing HDMI picture suggests a different investigation from a television that never reaches its home screen. A black display with sound also needs separate illumination and image-path checks. None of those observations proves that a new panel is needed.',
        ],
      },
      {
        heading: 'Plan the Delhi visit around access, not just the postcode',
        paragraphs: [
          'Requests can cover Mayur Vihar, Laxmi Nagar, Preet Vihar, Dwarka, Rohini and other Delhi areas, subject to appointment availability. A nearby East Delhi address and a cross-city location need different travel planning. Include the floor, lift size and parking instructions when booking, especially for a large set above a market or in a builder floor.',
          'Initial inspection may be possible where the TV stands. If board testing needs a bench, ask which checks were completed, why collection is necessary and how the screen will be protected. Do not remove the back cover or release a heavy wall bracket to prepare for the visit.',
        ],
      },
    ],
    table: {
      caption: 'Useful observations for a Toshiba inspection in Delhi',
      columns: ['What you see', 'What it helps separate', 'Information to share'],
      rows: [
        ['Menus work; one HDMI device is blank', 'External source, lead or input socket', 'Device name and whether another port works'],
        ['Sound continues behind a dark LED screen', 'Illumination failure or the image circuitry', 'Whether the logo briefly appears'],
        ['The startup logo never clears', 'Software loading, storage or mainboard behaviour', 'Full model code and any recent update'],
      ],
    },
    preparationHeading: 'Make the first inspection informative',
    preparation: ['Record the standby light and first few seconds after pressing power.', 'List connected boxes, consoles and sound equipment.', 'Keep the invoice and any previous repair bill available.'],
    costHeading: 'Approve a specific job rather than an open-ended repair',
    cost: 'Toshiba repair pricing in Delhi depends on the identified assembly, availability and condition of the screen. Ask for the diagnosis, proposed part, labour and any collection charge together. A board repair and a damaged-glass replacement have very different economics. Compare an expensive display estimate with an equivalent new set before giving approval; no repair should start on the strength of a guessed fault.',
    coverage: 'Delhi doorstep support is scheduled from C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096. Share your exact locality when requesting a slot; coverage does not imply a separate Toshiba branch in every area.',
    faqs: [
      { question: 'Is the Delhi service an authorised Toshiba repair centre?', answer: 'No. GR Solution is an independent business. For a television covered by a manufacturer plan, contact the warranty provider before arranging paid third-party work.' },
      { question: 'Does a Toshiba that has sound need a replacement screen?', answer: 'Not necessarily. On an LED-based model, illumination can fail while the video image still exists. Display electronics and the panel must also be considered before deciding which part is responsible.' },
      { question: 'Can an older Toshiba model still be repaired?', answer: 'Age alone does not decide it. The technician needs to identify the fault and check whether a compatible component is obtainable at a sensible price. A healthy panel makes board-level work more promising.' },
    ],
    cta: 'Send the Toshiba product code, the symptom and your Delhi locality to arrange an inspection with GR Solution.',
  },
  'toshiba-tv-repair-noida': {
    answer: 'For Toshiba TV repair in Noida, GR Solution can assess missing pictures, power trouble and smart-interface faults at your address. Explain whether the problem affects the built-in menu, an app or an attached device. That distinction helps decide which checks and equipment the visit needs.',
    sections: [
      {
        heading: 'Find out where the picture or sound disappears',
        paragraphs: [
          'Start with the television menu rather than the set-top box picture. If settings remain clear while a broadcast freezes, the source, cable or connection may be the issue. If menus also flicker or show lines, the television itself needs closer attention. This simple comparison is useful when a Noida flat has several HDMI devices and the screen is fitted tightly to a wall.',
          'Streaming faults need a second comparison. Try an ordinary channel or another app and note whether only one service fails. Network congestion, account problems and a software fault can resemble a failing smart board. Avoid installing firmware found for a similar Toshiba model: the exact product and software region matter.',
        ],
      },
      {
        heading: 'Prepare a society flat for a screen inspection',
        paragraphs: [
          'Noida appointments can include sectors 18, 62, 63, 75, 76, 104 and 137, with timing confirmed against the location. Register the technician with society security and name the tower as well as the sector. Tell us if a soundbar, cabinet or concealed wiring blocks access to the television connectors.',
          'A screen should stay on its existing support until the handling plan is agreed. Large sets may need another person and a clear working surface. If the reported issue began after shifting the TV or changing a wall bracket, include that detail without trying to reproduce the fault by pushing the panel.',
        ],
      },
    ],
    table: {
      caption: 'Toshiba Noida checks before a parts decision',
      columns: ['Comparison', 'Possible direction', 'Next observation'],
      rows: [
        ['Streaming fails but HDMI is stable', 'App, network or platform software', 'Does another streaming service load?'],
        ['Every source has the same vertical mark', 'Display connection, driver or panel', 'Is the mark visible over settings?'],
        ['A source works until another device starts', 'HDMI control or connected equipment', 'Which device triggers the change?'],
      ],
    },
    preparationHeading: 'Details that avoid a second trip to your tower',
    preparation: ['Photograph the Toshiba identification sticker if it is accessible.', 'Describe the wall mount and the space below the screen.', 'Send the gate-entry procedure with a contact number for arrival.'],
    costHeading: 'Separate connection work from hardware replacement',
    cost: 'The Noida estimate should reflect what inspection establishes, whether that is a connector, illumination circuit or mainboard. Agree any handling requirements before the appointment, then request the total for the proposed repair. Software symptoms do not automatically justify a replacement board. When glass damage or an expensive display assembly is confirmed, weigh that cost against replacement rather than paying for several speculative parts.',
    coverage: 'Noida visits operate from the GR Solution workshop in New Kondli, Delhi. Sector, society and access details determine scheduling; a listed service area is not a claim of an office inside your complex.',
    faqs: [
      { question: 'Can you inspect a wall-mounted Toshiba in a Noida society?', answer: 'Yes, subject to safe access and a confirmed appointment. Let us know the screen size and bracket arrangement first. The technician will explain whether removal is needed rather than asking you to demount it yourself.' },
      { question: 'Why does my Toshiba show a clear menu but no set-top box picture?', answer: 'The TV can produce an image, so the source device, selected input, HDMI lead and port are useful starting points. A hardware input fault remains possible; the menu comparison narrows the investigation.' },
      { question: 'Should a Toshiba under warranty go to GR Solution?', answer: 'Use the warranty route first if the fault is covered. This is independent repair support, not Toshiba-authorised warranty servicing. Have the invoice ready so paid work does not begin unnecessarily.' },
    ],
    cta: 'Share which inputs fail and the society or sector for your Toshiba service request in Noida.',
  },
  'toshiba-tv-repair-greater-noida': {
    answer: 'GR Solution arranges Toshiba TV inspections across Greater Noida, including Alpha, Beta, Gamma, Pari Chowk and Greater Noida West where appointments are available. A short startup recording and the model label help plan a visit, particularly when the television restarts or never finishes loading.',
    sections: [
      {
        heading: 'Describe a restart by its timing and trigger',
        paragraphs: [
          'A television that repeatedly returns to the Toshiba logo is behaving differently from one that loses mains power. Note whether the standby indicator remains lit, whether sound cuts out and whether restarting happens immediately or after viewing for a while. Those observations guide checks of software, storage, connected equipment and power delivery; they do not identify a failed board on their own.',
          'If it is safe to use the normal controls, note whether unplugging an external USB accessory changes the behaviour. Do not run repeated resets or force an update while the TV is unstable. A model-specific recovery procedure may be appropriate after diagnosis, and some resets erase accounts, tuned channels and personal settings.',
        ],
      },
      {
        heading: 'Match the appointment to the address and installation',
        paragraphs: [
          'Greater Noida and Greater Noida West cover different routes from the Delhi workshop. Include the precise sector, nearest landmark and society name rather than just a broad city label. Mention whether the property is a plotted house, a high-rise flat or an office; the access and working space can change what is practical during inspection.',
          'If a failure seems linked to an inverter or generator changeover, describe the sequence. Have electrical supply concerns checked by a qualified electrician rather than testing exposed connections. The TV must also be assessed, because an unstable power supply and an internal fault can produce similar shutdown symptoms.',
        ],
      },
    ],
    table: {
      caption: 'Information for a Toshiba startup investigation in Greater Noida',
      columns: ['Behaviour to record', 'Diagnostic question', 'Useful evidence'],
      rows: [
        ['Logo repeats without reaching the home screen', 'Does loading fail at the same stage?', 'One complete startup video'],
        ['Shutdown follows backup-power changeover', 'Is the trigger external or inside the set?', 'Sequence of the changeover and shutdown'],
        ['TV starts only after several attempts', 'Is standby or the startup supply unstable?', 'Cold-start behaviour, not forced repeated cycling'],
      ],
    },
    preparationHeading: 'Send a usable brief before the journey',
    preparation: ['Include the entire model suffix, not only the Toshiba series name.', 'Say whether the TV has previously had board or software work.', 'Describe any stairs and whether the screen can remain in place.'],
    costHeading: 'Check parts compatibility before committing money',
    cost: 'For a Greater Noida Toshiba repair, ask how the proposed component will be matched to the existing television. Similar-looking boards can use different firmware or panel configurations. Availability needs confirmation rather than a guaranteed same-day promise. The written estimate should distinguish diagnosis, parts, labour and any agreed transport. If a replacement display costs close to a comparable TV, keeping an ageing set may offer little benefit.',
    coverage: 'Visits are coordinated from New Kondli, not a claimed local Toshiba service centre. Knowledge Park, Techzone and nearby Greater Noida addresses can be discussed when confirming the route and a suitable time window.',
    faqs: [
      { question: 'Can a Toshiba boot loop be fixed without changing the panel?', answer: 'It can. The startup path involves software, storage, the mainboard and power supply, while the panel is a separate assembly. Testing is needed to establish which system is stopping normal operation.' },
      { question: 'Does Greater Noida West need different booking details?', answer: 'Provide the township, tower and map landmark so the address is placed on the correct route. If collection becomes necessary, service-lift access and packaging arrangements must be agreed as well.' },
      { question: 'Are Toshiba spare parts guaranteed to be available?', answer: 'No. Supply depends on the exact model and the required part. GR Solution provides independent repair advice and will discuss feasibility before you approve work, including whether a manufacturer warranty route is more appropriate.' },
    ],
    cta: 'Request a Greater Noida Toshiba visit with a startup clip, identification label and a precise location.',
  },
  'toshiba-tv-repair-ghaziabad': {
    answer: 'Toshiba television repair in Ghaziabad is available through GR Solution by appointment. Inspection can distinguish a dark backlight, failed startup, audio trouble or an input problem before a repair is priced. Share your locality and what appears on screen so the enquiry starts with evidence.',
    sections: [
      {
        heading: 'Keep a dark picture separate from a damaged display',
        paragraphs: [
          'On an LED-based Toshiba, hearing a programme while seeing nothing may indicate lost illumination, but it is not a complete diagnosis. A technician checks light output, video generation and the display connections before recommending strips, a driver or another assembly. QLED sets also use a backlight; the label does not make every dark-screen complaint a panel replacement.',
          'Lines, coloured patches or a picture that disappears as the television warms need a different assessment. Note whether the defect sits over the Toshiba menu and whether it has changed since it first appeared. A photo taken from directly in front is more useful than pressing on an edge to make the mark move.',
        ],
      },
      {
        heading: 'Account for the building before moving the Toshiba',
        paragraphs: [
          'Indirapuram societies and Vaishali or Vasundhara builder floors can present different handling constraints. Tell us whether there is a usable lift, a staircase turn or a fixed cabinet surrounding the set. A television with a large panel should not be carried by one person simply to make room for inspection.',
          'Ghaziabad enquiries can also include Kaushambi, Sahibabad, Raj Nagar Extension and Crossings Republik, with availability checked for the specific address. If the set must leave home, agree the recorded condition, accessories and reason for workshop work first. Keeping a photograph of the unlit screen helps document existing scratches or cracks.',
        ],
      },
    ],
    table: {
      caption: 'Toshiba picture symptoms to describe when booking in Ghaziabad',
      columns: ['Screen observation', 'Inspection focus', 'Avoid assuming'],
      rows: [
        ['Very dim scene with normal programme audio', 'Backlight supply, LEDs and video output', 'That all black screens require new glass'],
        ['A fixed stripe over every source', 'Panel drivers and display signal connections', 'That changing the HDMI lead will cure it'],
        ['Picture vanishes after the set heats up', 'Temperature-sensitive electronics and illumination', 'That repeated restarting is a lasting repair'],
      ],
    },
    preparationHeading: 'Preserve the evidence and protect the screen',
    preparation: ['Capture the fault before switching the television off normally.', 'Write down whether audio and remote response continue.', 'Leave the rear enclosure closed and clear nearby fragile items.'],
    costHeading: 'Compare a backlight quote with a panel quote correctly',
    cost: 'A backlight job and a complete display replacement use different parts and labour. Ask which has actually failed on your Toshiba and what testing supports that conclusion. The Ghaziabad estimate should identify any collection requirement and the warranty terms for the approved work. With an intact display, repairing illumination or a power circuit may be worthwhile; physical glass damage needs a separate replacement-cost comparison.',
    coverage: 'GR Solution serves Ghaziabad from its Delhi address in New Kondli. It is an independent repairer with no claim of Toshiba authorisation or a dedicated branch in each Ghaziabad neighbourhood.',
    faqs: [
      { question: 'Does QLED mean a Toshiba has no backlight?', answer: 'No. QLED is an LCD-based display with quantum-dot technology and still uses illumination behind the image. It should not be confused with self-emissive OLED, which has a different diagnostic path.' },
      { question: 'Can you collect a large Toshiba from an upstairs Ghaziabad home?', answer: 'Discuss the size, access and reason for collection first. Whether transport is needed depends on the inspection, and safe handling arrangements must be confirmed rather than assumed from the booking.' },
      { question: 'Will the display fault return after a Toshiba repair?', answer: 'No repairer can promise that an ageing television will never develop another fault. Ask about the specific work, its coverage and after-repair picture checks. Use manufacturer support first where an existing warranty applies.' },
    ],
    cta: 'For a Ghaziabad Toshiba appointment, send a picture of the fault and tell us the floor, locality and screen size.',
  },
  'lg-tv-repair-noida': {
    answer: 'GR Solution offers independent LG TV repair in Noida for LED and OLED televisions, including power, display, HDMI and WebOS symptoms. Identifying the display type matters: an OLED does not contain LED backlight strips, so the same dark-screen description can require a very different investigation.',
    sections: [
      {
        heading: 'Give an LG LED and an LG OLED different checks',
        paragraphs: [
          'The model label is the reliable starting point when you are unsure which screen you own. For an LCD-based LG LED, illumination, its driver and the picture signal can be tested separately. In an OLED the pixels emit their own light. Selling a backlight replacement for an OLED would therefore be the wrong repair, even if sound continues behind a black screen.',
          'Take photographs of lines, colour changes or marks over a neutral menu background. A mark visible only in one programme may be part of that source. Persistent unevenness needs assessment of settings, normal panel-care behaviour and the display itself. Temporary image retention and permanent burn-in should not be treated as interchangeable diagnoses.',
        ],
      },
      {
        heading: 'Arrange safe access to a premium screen in Noida',
        paragraphs: [
          'For a society appointment, provide the sector, tower, gate approval and whether a flush mount hides the cables. The first visit can start with external checks; do not lift a thin LG OLED by its upper edge to expose a serial sticker. Use the settings information or invoice if the rear label is inaccessible.',
          'Noida support can cover central sectors and Expressway addresses such as Sector 137, subject to scheduling. Before any paid opening, check the invoice and extended-cover documents. An independent inspection is not a manufacturer warranty claim, and a covered display issue should be raised with the appropriate provider first.',
        ],
      },
    ],
    table: {
      caption: 'LG display distinctions for a Noida service enquiry',
      columns: ['LG symptom', 'What must be established', 'Possible next step'],
      rows: [
        ['LED model has audio but almost no light', 'Illumination supply versus image generation', 'Measure backlight circuits before ordering strips'],
        ['OLED has a lasting logo-shaped mark', 'Retention, compensation history or panel wear', 'Assess panel condition and replacement economics'],
        ['A console loses its picture while menus remain', 'Input settings, HDMI cable or port behaviour', 'Compare another compatible source first'],
      ],
    },
    preparationHeading: 'Information for the LG technician',
    preparation: ['Send the complete model identifier and a full-screen photo.', 'Say whether the same fault appears in WebOS and on HDMI.', 'Mention screen size, mounting style and any accidental impact.'],
    costHeading: 'Make a premium-panel spending decision with evidence',
    cost: 'LG repair costs in Noida are established after the fault is identified. Ask whether the proposal concerns a power board, mainboard, LED illumination or the OLED assembly itself. A panel quote needs comparison with the price and warranty of a suitable new television. Keep any agreed demounting and transport costs visible in the estimate rather than approving an undefined display repair.',
    coverage: 'Visits to sectors 18, 62, 75, 76, 104, 137 and other Noida addresses are coordinated from New Kondli. Confirm the exact address and appointment; GR Solution does not present itself as an LG-authorised service centre.',
    faqs: [
      { question: 'Can an LG OLED be repaired by replacing LED strips?', answer: 'No. OLED pixels are self-lit, so there is no separate strip backlight. Power and board faults may still be repairable, while actual OLED panel damage requires a different cost assessment.' },
      { question: 'Should I repeatedly run LG pixel cleaning to remove a mark?', answer: 'Follow the instructions for your exact LG model. Do not repeatedly force a maintenance cycle or assume every mark will clear. Photograph the symptom and seek model-specific advice if it persists.' },
      { question: 'Is an LG television collected automatically after booking in Noida?', answer: 'No. The inspection determines whether work can remain at home or needs workshop facilities. A collection plan, handling and any charge should be explained before the television is moved.' },
    ],
    cta: 'Tell GR Solution whether your LG is LED or OLED and share the Noida sector to start the service enquiry.',
  },
  'lg-tv-repair-greater-noida': {
    answer: 'LG TV servicing in Greater Noida through GR Solution covers independent diagnosis of WebOS, startup, connectivity, sound and picture problems. Describe what the television can still do before booking. A working settings screen, for example, can help separate a smart-feature complaint from a display failure.',
    sections: [
      {
        heading: 'Separate a WebOS problem from a television that cannot start',
        paragraphs: [
          'If the LG home screen opens but an app will not load, compare another service and a normal HDMI input. A subscription issue or wireless connection may not require any internal work. Note an error message instead of deleting every setting. When the television never reaches WebOS, the investigation widens to boot software, storage, power stability and board functions.',
          'Audio complaints also benefit from a clear comparison. Tell us whether the internal speakers work and whether the fault occurs only through a soundbar. HDMI ARC settings, the connected equipment and the lead should be examined before a TV audio circuit is blamed. Keep the original connection arrangement documented so the repaired set can be tested with the equipment you actually use.',
        ],
      },
      {
        heading: 'Use the Greater Noida appointment for a complete diagnosis',
        paragraphs: [
          'Alpha, Beta and Gamma sectors, the Knowledge Park area and Greater Noida West need an exact address for route planning. A plotted house may offer a convenient working area, while a township flat may need visitor registration. Confirm both access and the size of the screen so inspection is not delayed by a locked utility room or an obstructed wall mount.',
          'For an intermittent restart, record the elapsed viewing time and the connected devices. Report any relationship with backup-power switching as an observation, not proof of a failed component. Electrical supply testing belongs with a qualified electrician; the LG still needs its own checks before anyone recommends a new power board.',
        ],
      },
    ],
    table: {
      caption: 'LG software and connection comparisons in Greater Noida',
      columns: ['Working function', 'Failing function', 'Question for diagnosis'],
      rows: [
        ['WebOS menus and broadcast picture', 'One streaming application', 'Account, application or network-specific problem?'],
        ['Internal LG speakers', 'Soundbar connected through ARC', 'Connection setting or external audio device?'],
        ['Standby indicator responds', 'Startup stops before the interface', 'Boot path or power sequencing fault?'],
      ],
    },
    preparationHeading: 'Keep a record before changing settings',
    preparation: ['Copy the error message and LG software version when available.', 'List consoles, USB devices and audio equipment currently attached.', 'Share the society, entrance instructions and a convenient time window.'],
    costHeading: 'Pay for the confirmed fault, with a repair limit in mind',
    cost: 'A Greater Noida LG estimate should explain whether configuration work, a board repair or a replacement assembly is proposed. An app failing to load is insufficient evidence for buying a motherboard. For cracked LED glass or a damaged OLED panel, consider the age of the whole set and a new-TV alternative. Parts supply, transport and the terms covering completed work need confirmation before spending is authorised.',
    coverage: 'GR Solution travels from its New Kondli workshop for Greater Noida bookings. The service is independent of LG; manufacturer-covered faults should be directed to the warranty provider rather than treated as paid local repairs.',
    faqs: [
      { question: 'Does a slow LG WebOS home screen mean the motherboard has failed?', answer: 'Not by itself. Software state, connected storage and network behaviour can affect responsiveness. A board problem is one possibility, but it requires testing rather than a diagnosis based only on a slow menu.' },
      { question: 'Can an LG restart be caused by an attached device?', answer: 'Connected HDMI or USB equipment can affect operation in some configurations. Record whether the restart follows use of a specific device. That comparison helps the technician investigate without declaring the external device or TV faulty in advance.' },
      { question: 'Will all LG faults be finished during the first Greater Noida visit?', answer: 'Completion depends on the diagnosis, compatible parts and safe working access. Supplying a model code and symptom video improves preparation, but same-visit completion cannot be promised before the set is assessed.' },
    ],
    cta: 'Send your LG model, any WebOS error and the Greater Noida address so the appointment can be prepared around the actual fault.',
  },
  'vu-tv-repair-greater-noida': {
    answer: 'For Vu TV repair in Greater Noida, GR Solution checks the reported problem against the exact television model and installation. Startup freezes, a dark 4K picture, missing sound and connection faults require different tests. An inspection-based estimate comes before any approved repair or parts replacement.',
    sections: [
      {
        heading: 'A 4K or Smart TV label is not a spare-part specification',
        paragraphs: [
          'Vu televisions span different sizes, software generations and display assemblies. Two sets marketed as 4K can need different mainboards, LED arrays or remotes. Send the complete identification label where accessible and tell us which smart interface appears. A photograph of the startup screen can help when the settings page will not open.',
          'A set stuck at its logo may have a loading problem, unstable supply or a mainboard fault; it does not automatically need a new screen. Conversely, one fixed line appearing on menus and external sources needs attention to the display path. Keeping those reports separate prevents a generic replacement recommendation from substituting for diagnosis.',
        ],
      },
      {
        heading: 'Check the devices used with the Vu, not only the television',
        paragraphs: [
          'A streaming stick, set-top box or receiver can make a healthy screen appear to fail. Describe whether sound vanishes through the internal speakers as well as external equipment and whether a different HDMI input behaves normally. Record the original cable positions before changing anything so the technician can reproduce your setup.',
          'For Greater Noida West flats or addresses near Pari Chowk, share the society or street and the nearest entrance. Knowledge Park and Techzone enquiries also need the precise building. Scheduling is confirmed from the New Kondli base; being listed as a service area does not mean there is a Vu branch within the neighbourhood.',
        ],
      },
    ],
    table: {
      caption: 'How to describe a Vu fault for a Greater Noida visit',
      columns: ['Reported problem', 'Useful distinction', 'Preparation for inspection'],
      rows: [
        ['Vu logo stays on screen', 'Frozen loading versus a complete power loss', 'Show the indicator and startup sequence together'],
        ['Picture is dark but audio plays', 'LED illumination versus missing video', 'Mention any brief flash when starting'],
        ['Remote pairs but controls the TV unreliably', 'Remote, pairing state or receiver response', 'Keep both original and replacement remotes nearby'],
      ],
    },
    preparationHeading: 'Help match the visit to the installation',
    preparation: ['State the screen size and whether it is on a stand or bracket.', 'Mention previous part changes and retain their invoices.', 'Arrange entry permission and clear space without moving the panel alone.'],
    costHeading: 'Decide whether the Vu has a useful repair path',
    cost: 'The price depends on the specific failure and the availability of a matching part, not just the diagonal size. With undamaged glass, work on illumination, power or audio may be practical. An unavailable board or an expensive damaged panel can change that decision. Ask for the complete proposed charge, including agreed handling, and what the repair warranty covers before accepting the work.',
    coverage: 'Bookings can be discussed for Alpha, Beta, Gamma, Greater Noida West and neighbouring sectors. GR Solution provides independent Vu support; an active manufacturer or retailer warranty should be checked before commissioning outside repair.',
    faqs: [
      { question: 'Can any Vu motherboard be fitted to another Vu 4K TV?', answer: 'No. Board revision, panel compatibility and the required software must match. Choosing a board only by brand and resolution can leave the television unusable or create another fault.' },
      { question: 'Does a frozen Vu startup logo mean the saved apps must be erased?', answer: 'A reset may be one diagnostic option, but it is not the only one and can remove saved accounts or settings. The exact model and failure should be reviewed before applying a recovery procedure.' },
      { question: 'Is a home visit possible for a large Vu in Greater Noida?', answer: 'An appointment can start at the installation address, subject to access. Some jobs require tools or workspace beyond the home setup. Any recommendation to move the set should follow an explanation of that requirement.' },
    ],
    cta: 'Request Vu support with the full product label, an honest symptom description and your Greater Noida location.',
  },
  'oled-qled-tv-repair-noida': {
    answer: 'OLED and QLED TV repair in Noida begins with identifying the display technology. GR Solution inspects premium televisions independently and explains whether the symptom involves settings, power, boards, illumination or the panel. OLED uses self-emitting pixels; QLED is LCD-based and uses a backlight, so repair options differ.',
    sections: [
      {
        heading: 'Know which premium screen is being diagnosed',
        paragraphs: [
          'Similar marketing labels do not make the internal assemblies interchangeable. On a QLED, uneven zones or a picture that is visible only very faintly can involve illumination and its driving circuits. An OLED has no separate backlight to replace. A dark region or image-retention complaint needs assessment appropriate to that model rather than a standard LED-strip quotation.',
          'Use ordinary content and the television menu to record the issue. A mark appearing only in one video can come from the source; a defect over every input needs closer display-path checks. Note whether local dimming, ambient-light adjustment or picture mode changes the appearance. Do not press the glass or repeatedly force panel maintenance routines to test a suspected fault.',
        ],
      },
      {
        heading: 'Keep the large Noida screen safe while the options are checked',
        paragraphs: [
          'For a wall-mounted television in an Expressway society or another Noida sector, explain the bracket type and access to the rear connectors. A thin premium panel can be damaged by twisting during removal. Discuss the workspace and handling requirements before anyone loosens the mount; a lift does not by itself make transport safe.',
          'Locate the invoice and any extended service plan before commissioning independent work. A qualifying manufacturer claim can be more appropriate than paying for a display assembly. Where outside repair is sensible, agree which measurements support the diagnosis, what will be changed and whether bench facilities are actually necessary.',
        ],
      },
    ],
    table: {
      caption: 'OLED versus QLED: what a Noida repair estimate should distinguish',
      columns: ['Display or symptom', 'Relevant investigation', 'Spending consideration'],
      rows: [
        ['QLED with uneven brightness', 'Dimming behaviour, illumination zones and supply', 'A backlight fault is different from damaged LCD glass'],
        ['OLED with a persistent image-shaped mark', 'Normal maintenance history and pixel wear', 'Panel work can outweigh the remaining value'],
        ['Either technology fails only with one HDMI source', 'Signal format, input configuration and connection', 'Prove a TV fault before approving hardware'],
      ],
    },
    preparationHeading: 'Prepare evidence for the premium-display visit',
    preparation: ['Provide the brand, full model, screen size and purchase date.', 'Take an unedited photo with the defect visible over a normal menu.', 'Describe mounting, society entry and any recent physical damage.'],
    costHeading: 'Compare the actual assembly cost with a new television',
    cost: 'OLED/QLED repair prices in Noida cannot be reduced to one panel-repair rate. A configuration correction, power-board job and replacement OLED assembly have different costs and prospects. Request the proposed component, labour, handling charges and warranty in writing. For a high display quote, compare a similar new model and its cover, not the original purchase price. Parts availability must be confirmed for the exact variant.',
    coverage: 'GR Solution can discuss appointments in sectors 62, 75, 76, 104, 137 and other Noida locations. Work is coordinated from New Kondli as an independent repair service, with the visit and safe handling confirmed for your installation.',
    faqs: [
      { question: 'Can OLED burn-in always be removed with a refresh cycle?', answer: 'No. Temporary retention can differ from permanent pixel wear. Use the maintenance guidance supplied for the exact television and seek assessment of a persistent mark; a refresh procedure is not a guaranteed panel repair.' },
      { question: 'Does a dark QLED zone mean the entire display must be replaced?', answer: 'Not necessarily. Local-dimming hardware, its control and the light supply can cause brightness problems. The LCD panel and the image path also need evaluation before a specific replacement is recommended.' },
      { question: 'Should a cracked premium TV be powered on for a diagnosis video?', answer: 'Do not keep testing a physically damaged screen or a set with exposed or displaced parts. Photograph the damage with the television off and ask for handling guidance. Glass damage needs a different feasibility discussion from a software complaint.' },
    ],
    cta: 'Share the OLED or QLED model and your Noida installation details to discuss the safest inspection route.',
  },
  // 18 Nov 2026. Not indexed ("crawled, not indexed"): ~75% of the copy matched the
  // Samsung pages for the other cities. Demand (Keyword Planner, India): "samsung
  // service center noida" 5,400/mo, "samsung tv service center noida" 210/mo
  // (+336% YoY), "samsung tv repair noida" 30/mo, so the page speaks to people
  // looking for a service centre: warranty cases to Samsung, out-of-warranty
  // repair here. Samsung facts come from Samsung India's warranty, out-of-warranty
  // charges and Device Care / Self Diagnosis support pages; Noida facts from
  // cityLocalFacts.js; prices from data/pricing.js.
  'samsung-tv-repair-noida': {
    metaDescription: 'Samsung TV out of warranty in Noida? Independent home repair for LED, Crystal UHD and QLED TVs: free diagnosis, written estimate. Not a Samsung service centre.',
    answer: 'Looking for a Samsung service centre in Noida? If your Samsung TV is still under warranty, book through Samsung India’s official support, because Samsung states that third-party repair attempts are not covered by its warranty. Once the warranty has ended, GR Solution repairs Samsung LED, Crystal UHD and QLED TVs at home across Noida, with a free diagnosis and a firm estimate before any paid work. GR Solution is independent and is not a Samsung-authorised service centre.',
    sections: [
      {
        heading: 'Samsung service centre or independent repair: which one you need',
        paragraphs: [
          'Most Noida searches for a Samsung service centre come down to one of two needs: a warranty repair, or a working TV at a fair price after the warranty has ended. They call for different routes. Samsung India lists a 12-month standard warranty for its TVs and a three-year programme on selected models, so the purchase invoice decides the first call, not the phone number that appears first in a search.',
          'Once the standard warranty and any extended plan have ended, you can compare Samsung’s out-of-warranty service with an independent repairer. Samsung India publishes its out-of-warranty labour charges and notes that parts, taxes and transport are extra, with a visiting charge for inspection where applicable. Here the diagnosis is free, and the written estimate covers parts and labour before anything is opened for repair.',
        ],
      },
      {
        heading: 'Run Samsung’s built-in Self Diagnosis before the visit',
        paragraphs: [
          'Samsung TVs from 2020 onwards include a Self Diagnosis menu, normally under Settings › Support › Device Care › Self Diagnosis; on some models it sits directly under Support. Its Picture Test displays a high-definition test image, its Sound Test plays a melody through the speakers, and the same menu holds HDMI Troubleshooting and a Smart Hub Connection Test.',
          'Two minutes with these tests narrows the fault before anyone touches the set. A clean test picture with a faulty programme points to the source, cable or settings rather than the panel. Lines or dark patches on the test picture itself mean the display path inside the TV is involved. Note the result, take a photo, and include it when you book.',
        ],
      },
      {
        heading: 'Read the model number before you call',
        paragraphs: [
          'The label on the back tells the technician what kind of Samsung you own. Indian Samsung LED and Crystal UHD models usually begin with UA and QLED models with QA, followed by the screen size in inches: a UA43 model is a 43-inch LED TV, a QA65 model a 65-inch QLED. A letter after the series name marks the model year.',
          'The panel type changes the repair. On an LED or Crystal UHD set, sound with a black screen usually means backlight strips or their driver. A QLED adds a quantum-dot layer in front of a similar LED backlight, so colour or uniformity complaints are checked more carefully before any part is assumed to have failed.',
        ],
      },
      {
        heading: 'Planning a Samsung repair visit in Noida',
        paragraphs: [
          'Noida is next door to our New Kondli workshop. Sectors 15, 16 and 18 near the Delhi border are short trips, the Sector 62–63 belt is a moderate drive, and the Expressway sectors from 128 to 137 are the longer Noida visits. Electricity here is distributed by PVVNL, and most high-rise societies switch to generator backup during a cut; that changeover is a common moment for a TV’s power board to fail.',
          'Many Samsung TVs in Noida societies are large and wall-mounted. Share the tower, floor, gate-pass arrangement and how the set is mounted, so the visit is planned around access rather than discovered at the door. Power board, backlight and software faults are normally repaired inside the flat; a panel goes to the workshop only when a bench is genuinely needed.',
        ],
      },
    ],
    table: {
      caption: 'Samsung TV symptoms in Noida homes: first check and usual path',
      columns: ['Samsung symptom', 'First check', 'Usual path'],
      rows: [
        ['Sound plays, screen stays black', 'Self Diagnosis Picture Test, then a torch test on the screen', 'Backlight strip or driver repair'],
        ['Dead after the generator changeover', 'Power supply board behaviour', 'Power board repair, usually at home'],
        ['Stuck on the Samsung logo or restarting', 'Samsung’s software steps for the model, then supply and mainboard', 'Software fix first; board repair only with evidence'],
        ['Lines appear on the test picture too', 'T-Con board and panel connections', 'Board repair if the panel is intact'],
        ['Apps freeze but the picture is fine', 'Smart Hub Connection Test and the home network', 'Software and network fixes, no parts'],
      ],
    },
    preparationHeading: 'Before you call about a Samsung TV in Noida',
    preparation: [
      'Check the invoice: if Samsung’s warranty or an extended plan still covers the TV, book with Samsung first.',
      'Note the full model number (UA… or QA…) and the screen size.',
      'Run Self Diagnosis › Picture Test and Sound Test, and note what you saw.',
      'Share your sector, tower and floor, and whether the TV is wall-mounted.',
    ],
    costHeading: 'What a Samsung repair in Noida costs',
    cost: `The price depends on the failed part and the screen size, not on the city. The price table on this page shows indicative Delhi NCR market ranges: backlight strips on a 32–43 inch LED or Crystal UHD set, for example, typically fall in the ₹${repairPriceBands.find((row) => row.fault === 'Backlight / LED strip replacement').bands[0]} band. A QLED or large-panel job needs the exact model before a figure means anything. You get a firm estimate after the free diagnosis, before any paid work, with the 90-day service warranty terms confirmed where applicable.`,
    coverage: 'Samsung TV visits across Noida are coordinated from New Kondli: Sectors 15, 16 and 18 near the Delhi border, the Sector 62–63 belt, Sectors 75, 76 and 104, and the Expressway sectors up to 137. Confirm your exact address and slot when you call. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096. GR Solution is an independent repairer, not a Samsung-authorised service centre.',
    faqs: [
      { question: 'Is GR Solution the Samsung service centre in Noida?', answer: 'No. GR Solution is an independent TV repair provider based in New Kondli, East Delhi. For warranty repairs, use Samsung India’s official support. We repair out-of-warranty Samsung TVs at home across Noida.' },
      { question: 'My Samsung TV is still under warranty. Should I call you?', answer: 'Contact Samsung first. Samsung India states that third-party repair attempts are not covered by its warranty, so an independent repair could affect your cover.' },
      { question: 'How do I run Self Diagnosis on a Samsung TV?', answer: 'On models from 2020 onwards, open Settings, then Support, then Device Care, then Self Diagnosis, and run the Picture Test and Sound Test. On some models Self Diagnosis is directly under Support.' },
      { question: 'Can you repair a Samsung QLED TV in Noida?', answer: 'Yes, once it is out of warranty. Power board, mainboard, backlight and software faults on QLED sets are usually repairable at home. A damaged QLED panel is priced separately and can come close to the cost of a new TV.' },
      { question: 'Do you visit Expressway societies such as Sector 137?', answer: 'Yes. The Expressway sectors are the longer Noida visits, so share the tower, floor and gate-pass details when you book.' },
    ],
    cta: 'Share your Samsung model number, the Self Diagnosis result and your Noida sector to arrange an out-of-warranty repair visit.',
  },
  // 24 Dec 2026. The four pages below were "crawled, not indexed" or had no clicks in
  // 120 days (GSC, 24 Dec 2026); the Panasonic city pages shared 86% of their text.
  // OLED care facts: LG owner's manual and Sony support (pixel refresh runs in standby
  // and needs mains power). Panasonic facts: panasonic.com/in warranty page (one year
  // from invoice date) and store.in.panasonic.com model names. Local facts:
  // cityLocalFacts.js and serviceCityContent.js. Prices: data/pricing.js.
  'oled-qled-tv-repair-delhi': {
    reviewedAt: '2026-12-24',
    answer: `GR Solution repairs OLED and QLED TVs at home across Delhi, starting with a free diagnosis. A dead set, a frozen screen or a dark QLED picture is often a board, power or backlight fault that can be fixed. A damaged OLED panel is different: on a 44–55 inch set it costs roughly ₹${panelBand('OLED', 1)} to replace in the Delhi NCR market, so we compare it with a new TV before you decide.`,
    sections: [
      {
        heading: 'Faint logo or shadow on an OLED? Leave it on standby first',
        paragraphs: [
          'OLED TVs clean up temporary image retention on their own, but only while the set is on standby. LG’s owner manual says its pixel refresher will not run if the power cord is unplugged or the mains is off. Many homes switch the TV off at the wall every night, so the cycle never gets a chance.',
          'Turn the TV off with the remote and leave the wall switch on overnight. If the shadow has faded by morning, you do not need a repair. If the same mark is still there after a few nights, it may be permanent wear in the panel, and no board repair will remove that. We will tell you which one it is before any money is spent.',
        ],
      },
      {
        heading: 'A QLED can usually be repaired like any LED TV',
        paragraphs: [
          'The names sound alike, but a QLED is an LED TV with an extra colour layer. It has a backlight, a power board and a mainboard, and each can be repaired without touching the screen. Dark zones, a dim picture or sound with no picture usually lead us to the backlight and its driver.',
          'Before booking, switch off eco mode and the ambient light sensor in the picture settings. Both can make a healthy QLED look dull in the evening. If the picture is still uneven on the TV’s own menu, the fault is inside the set.',
        ],
      },
      {
        heading: 'How a visit works for a big screen in Delhi',
        paragraphs: [
          'Moving a large, thin panel is the riskiest part of the job, so we repair at home wherever the fault allows. Power boards, mainboards and software problems normally stay in your living room. Backlight and panel work needs the set taken down, and that takes two people.',
          'We start from New Kondli in East Delhi. Mayur Vihar, Laxmi Nagar and Preet Vihar are short trips. South Delhi, Dwarka and Rohini are cross-city journeys, so they are booked into a time window. If you live in a builder floor without a lift, tell us the floor and the screen size when you call.',
        ],
      },
    ],
    table: {
      caption: 'OLED and QLED problems: what to try, and what it usually means',
      columns: ['What you see', 'Try this first', 'What it usually means'],
      rows: [
        ['Faint logo that stays on an OLED', 'Standby overnight with the wall switch on', 'Temporary retention if it fades; panel wear if it does not'],
        ['Dark zones on a QLED', 'Turn off eco and ambient light modes', 'Backlight zone or driver, repairable'],
        ['Dead after a power cut or voltage spike', 'Try another wall socket once, then leave it off', 'Power board fault, usually fixed at home'],
        ['Thin coloured line from top to bottom', 'Open the TV menu and see if the line crosses it', 'Panel driver or panel; get a written quote'],
        ['Cracked glass', 'Switch it off and do not press the screen', 'New panel or new TV'],
      ],
    },
    preparationHeading: 'Have these ready when you call',
    preparation: [
      'The model number from the back label or the settings menu.',
      'A photo of the fault on the TV’s own menu, not on a film.',
      'Your Delhi locality, floor, and whether there is a lift.',
      'The invoice, in case the TV or its panel is still under warranty.',
    ],
    costHeading: 'What OLED and QLED repair costs in Delhi',
    cost: `Board and power faults cost far less than a panel. As a guide to the Delhi NCR market, a mainboard repair on a 44–55 inch set runs about ₹${repairBand('Mainboard / motherboard repair', 1)} and a power board about ₹${repairBand('Power supply board repair or replacement', 1)}, parts and labour included. A QLED panel of the same size is about ₹${panelBand('QLED', 1)}. Your own figure depends on the exact model, and you get it in writing before paid work starts.`,
    coverage: 'OLED and QLED visits cover East, South, West, North and Central Delhi from our New Kondli workshop. East Delhi has the shortest wait. For a 65-inch or larger set, mention how it is mounted so that two people are sent. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096.',
    faqs: [
      { question: 'Can OLED burn-in be repaired in Delhi?', answer: 'Temporary image retention often clears when the TV runs its own refresh cycle on standby. Permanent burn-in is wear inside the panel, and only a new panel removes it. We check which one you have before quoting.' },
      { question: 'How much does a new OLED panel cost?', answer: `In the Delhi NCR market, roughly ₹${panelBand('OLED', 1)} for a 44–55 inch OLED and ₹${panelBand('OLED', 2)} for 56 inches and above, including fitting. Always compare that with the price of a similar new TV.` },
      { question: 'Is a black OLED screen a backlight problem?', answer: 'No. An OLED has no backlight, because each pixel makes its own light. A black OLED screen with sound points to a board, power or panel fault.' },
      { question: 'Do you repair 65-inch and 77-inch TVs at home?', answer: 'Yes, wherever the fault allows. Large panels are handled by two people. Power, mainboard and software repairs normally do not need the set to leave your home.' },
    ],
    cta: 'Send the model number and a photo of the fault, and we will tell you what it is likely to be before we visit your Delhi address.',
  },
  'oled-qled-tv-repair-ghaziabad': {
    reviewedAt: '2026-12-24',
    answer: 'For OLED and QLED TV repair in Ghaziabad, check your warranty first, then call GR Solution. We diagnose the TV free at your home in Indirapuram, Vaishali, Vasundhara, Kaushambi, Raj Nagar Extension or Crossings Republik, and give you a written price. Patchy brightness on a QLED is usually repairable. A panel cracked by a knock often costs nearly as much as a new TV, and we will say so.',
    sections: [
      {
        heading: 'Is the TV still covered? Check before you pay anyone',
        paragraphs: [
          'Many premium TVs in Ghaziabad’s newer societies are only a few years old. Look for the purchase invoice and any extended plan the shop sold with the set. Some brands also cover the panel for longer than the rest of the TV, so read the card rather than guess.',
          'If the fault is covered, book with the brand. Opening the set yourself, or letting an independent repairer open it, can affect that cover. Accidental damage, such as a child’s toy hitting the screen, is normally outside a standard warranty, and that is when an independent price is worth having.',
        ],
      },
      {
        heading: 'Cloudy, patchy or half-dark picture on a QLED',
        paragraphs: [
          'Bright corners, grey clouds on night scenes or one dark block usually come from the backlight behind the panel, not from the panel itself. Larger QLEDs light the screen in separate zones. When one zone or its driver fails, only that part of the picture goes dark.',
          'You can help us by playing a plain grey picture and taking one photo from the front. Do this on the TV’s own app or menu, not only through the set-top box. If the patch shows on every source, the TV needs a technician. If it shows on one HDMI input only, change the cable before booking.',
        ],
      },
      {
        heading: 'The set died when the power came back',
        paragraphs: [
          'Ghaziabad’s supply comes from PVVNL, and storms and summer peaks bring voltage swings. A premium TV that goes dead at the moment power returns usually has a power board fault. That is good news, because the expensive panel is often untouched.',
          'Do not keep pressing the power button. Unplug the TV, wait, and try it once on a different socket. If it is still dead, leave it unplugged until we have checked it. A good surge protector afterwards costs little compared with a second repair.',
        ],
      },
    ],
    table: {
      caption: 'Repair or replace: typical Delhi NCR prices for a premium TV',
      columns: ['Job, parts and labour', '44–55 inch', '56 inch and above', 'Usually worth it?'],
      rows: [
        ['Power board', `₹${repairBand('Power supply board repair or replacement', 1)}`, `₹${repairBand('Power supply board repair or replacement', 2)}`, 'Yes'],
        ['Mainboard', `₹${repairBand('Mainboard / motherboard repair', 1)}`, `₹${repairBand('Mainboard / motherboard repair', 2)}`, 'Yes, on most sets'],
        ['QLED backlight', `₹${repairBand('Backlight / LED strip replacement', 1)}`, `₹${repairBand('Backlight / LED strip replacement', 2)}`, 'Yes, if the panel is healthy'],
        ['QLED panel', `₹${panelBand('QLED', 1)}`, `₹${panelBand('QLED', 2)}`, 'Compare with a new TV'],
        ['OLED panel', `₹${panelBand('OLED', 1)}`, `₹${panelBand('OLED', 2)}`, 'Only on newer, costly sets'],
      ],
      note: 'Market ranges, not a fixed quote. Sources are listed on the pricing page.',
    },
    preparationHeading: 'Before we come to your society',
    preparation: [
      'Tell us the tower and flat number, and arrange the gate entry.',
      'Say whether the TV is on a stand or fixed close to the wall.',
      'Keep the invoice and any extended-warranty card in hand.',
      'For a builder floor in Vaishali or Vasundhara, tell us the floor and whether there is a lift.',
    ],
    costHeading: 'How we price a premium TV repair',
    cost: 'First we find the failed part, free of charge. Then you get one written price for that repair. If the panel is the problem, we put the panel price next to the price of a similar new TV, so you can see whether the repair makes sense. You can say no at that point and owe nothing for the diagnosis.',
    coverage: 'Kaushambi, Vaishali and Indirapuram are close to our New Kondli workshop, nearer than much of South Delhi. Raj Nagar Extension and Crossings Republik are longer trips, so book those a little ahead. Same-day visits are available across Ghaziabad, with the slot confirmed on the call. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096.',
    faqs: [
      { question: 'Why does my QLED look cloudy in dark scenes?', answer: 'Uneven brightness in dark scenes usually comes from the backlight zones behind the panel. It can normally be repaired without replacing the screen.' },
      { question: 'A child hit the TV and now there is a line. Can it be fixed?', answer: 'If the panel is damaged inside, the line will not go away without a new panel. If the knock only loosened a connection, it may be repairable. We check that first and then give you both prices.' },
      { question: 'Do you offer same-day OLED or QLED visits in Ghaziabad?', answer: 'Yes, same-day visits are available across Ghaziabad. The exact time slot is confirmed when you call. If a special part is needed, the repair itself may take longer.' },
      { question: 'Will an independent repair affect my warranty?', answer: 'It can. If the TV is still under the manufacturer warranty or an extended plan, contact the brand first.' },
    ],
    cta: 'Tell us the TV model, what you see on the screen and your Ghaziabad society, and we will confirm a visit slot.',
  },
  'panasonic-tv-repair-delhi': {
    reviewedAt: '2026-12-24',
    metaDescription: 'Panasonic TV repair in Delhi for older Viera LED, LCD and plasma sets and newer smart TVs. Free diagnosis, parts checked first, written estimate. Independent.',
    answer: 'GR Solution repairs Panasonic TVs at home across Delhi, from older Viera LCD, LED and plasma sets to newer smart models. Many Panasonic TVs still in use here are past ten years old, so we check two things first: which part has failed, and whether that part can still be bought. Diagnosis is free, and you get a written price before any paid work.',
    sections: [
      {
        heading: 'Read the model number: it tells us what you own',
        paragraphs: [
          'Panasonic TVs sold in India have a model number that starts with TH, printed on the back label. In newer models the screen size comes next, so TH-43PS550DX is a 43-inch set. On many older Viera models there is a letter before the size: L for an LCD or LED set and P for a plasma.',
          'That one letter changes the whole job. A plasma has no backlight strips, runs hot and is very heavy. An LED set of the same age is lighter and its strips and boards are easier to match. Send us a photo of the label and we can check parts before we travel.',
        ],
      },
      {
        heading: 'Red light blinking and the TV will not start',
        paragraphs: [
          'When a Panasonic TV finds a fault inside, it can switch itself off and blink the power light. Count the blinks between the pauses, write the number down and tell us. The count is a clue to which section is unhappy, but it does not prove that a particular board has failed.',
          'Unplug the TV for a few minutes and try it once. If the light blinks again, leave it off. Starting it over and over does not clear the fault and can stress the power board. On older sets the power board is the first thing we test, because its capacitors age with heat.',
        ],
      },
      {
        heading: 'Is an old Panasonic worth repairing?',
        paragraphs: [
          'Often yes, if one part has failed and the screen is still good. A power board, a sound fault or a dead HDMI port is a small job next to the price of a new TV. If the picture has several problems at once, or the panel glass is damaged, the money is better spent on a new set.',
          'Parts decide the rest. Boards for popular models can sometimes still be found in Delhi’s component markets, and some boards can be repaired instead of replaced. If neither is possible, we tell you before you pay for anything.',
        ],
      },
    ],
    table: {
      caption: 'Panasonic TV faults we check in Delhi homes',
      columns: ['Fault', 'What we test', 'Likely result'],
      rows: [
        ['Red light blinks, no picture', 'Power board, then mainboard', 'Board repair if the part is available'],
        ['Takes a long time to start', 'Ageing capacitors on the power board', 'Small board repair'],
        ['Old LCD picture is dim or pink', 'Lamp or LED backlight and its supply', 'Backlight repair if the panel is good'],
        ['Plasma switches off when hot', 'Blocked vents, then power and sustain boards', 'Repair only if boards can be found'],
        ['No signal from the set-top box', 'Cable and source, then the HDMI port', 'Often a cable; sometimes a port repair'],
      ],
    },
    preparationHeading: 'What to tell us about the TV',
    preparation: [
      'The full TH model number from the back label.',
      'How many times the red light blinks, if it does.',
      'Roughly how old the TV is, and any earlier repair.',
      'Your colony, floor, and whether there is a lift for a heavy set.',
    ],
    costHeading: 'Panasonic TV repair prices in Delhi',
    cost: `For a 32–43 inch LED or LCD set, the Delhi NCR market range is about ₹${repairBand('Power supply board repair or replacement', 0)} for a power board, ₹${repairBand('Audio / speaker circuit repair', 0)} for a sound fault and ₹${repairBand('HDMI / input port repair', 0)} for an HDMI port, parts and labour included. Rare parts for old models can cost more, so we confirm the price for your model before you agree.`,
    coverage: 'We visit homes across Delhi from New Kondli. East Delhi areas such as Mayur Vihar, Laxmi Nagar and Preet Vihar are the quickest to reach. Dwarka, Rohini and South Delhi are booked a little ahead. Heavy plasma sets are repaired where they stand whenever possible. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096.',
    faqs: [
      { question: 'Do you still repair old Panasonic Viera TVs?', answer: 'Yes, if the part can be found or the board can be repaired. Send the model number first and we will check before the visit.' },
      { question: 'What does a blinking red light on a Panasonic TV mean?', answer: 'The TV has found an internal fault and shut itself down. The number of blinks is a clue to where the fault is. Testing is still needed to find the failed part.' },
      { question: 'Can a Panasonic plasma TV be repaired in Delhi?', answer: 'Sometimes. It depends on whether the power or sustain board for that model is available. Plasma TVs are no longer made, so we check parts before quoting.' },
      { question: 'Are you a Panasonic service centre?', answer: 'No. GR Solution is an independent TV repair service. If your Panasonic TV is under warranty, contact Panasonic India first.' },
    ],
    cta: 'Send a photo of the back label and tell us what the TV is doing. We will check parts and then arrange your Delhi visit.',
  },
  'panasonic-tv-repair-noida': {
    reviewedAt: '2026-12-24',
    metaDescription: 'Panasonic TV out of warranty in Noida or Greater Noida? Independent home repair, free diagnosis and a written estimate. Not a Panasonic service centre.',
    answer: 'Looking for a Panasonic TV service centre in Noida? If the set is less than a year old, call Panasonic India: its standard TV warranty runs one year from the invoice date. After that, GR Solution can repair it at your home in Noida or Greater Noida, with a free diagnosis and a written price first. We are independent and not a Panasonic-authorised service centre.',
    sections: [
      {
        heading: 'Panasonic’s warranty, or an independent repair?',
        paragraphs: [
          'Panasonic India’s warranty page says the company covers manufacturing defects in its LED TVs for one year from the date on the purchase invoice. It also says a repair during that year does not extend the period, and that the cover does not pass to a second owner. So find the invoice first.',
          'Inside that year, or with an extended plan, use Panasonic. Outside it, you are free to compare. Ask any repairer three things: what failed, what the full price is including parts, and what warranty the repair carries. We answer all three in writing, and the diagnosis costs nothing.',
        ],
      },
      {
        heading: 'Smart TV problems on newer Panasonic models',
        paragraphs: [
          'Panasonic’s current range in India includes Google TV models such as the PX740 and PX750 series. If one app fails but the rest work, the TV hardware is probably fine. Update the app, restart the router and check the TV’s storage before you book a visit.',
          'It is a different story if the TV sticks on the logo or restarts by itself on every input. We try the software steps for that model first. If it still will not settle, we test the power supply and the mainboard, because an unstable supply can look exactly like bad software.',
        ],
      },
      {
        heading: 'Visits in Noida sectors and Greater Noida',
        paragraphs: [
          'Sectors 15, 16 and 18 are just across the border from our New Kondli workshop. Sectors 62 and 63 are a moderate drive, and Sectors 75, 76, 104 and the Expressway belt take longer. Most societies want a gate entry in advance, so share the tower and flat number when you book.',
          'We cover Greater Noida from the same team, including Alpha, Beta, Gamma, Pari Chowk and Greater Noida West. It is a 35 to 45 km drive, so we ask more questions on the phone and try to bring the right part the first time. For an old model we confirm that the part exists before setting out.',
        ],
      },
    ],
    table: {
      caption: 'Which route fits your Panasonic TV?',
      columns: ['Your situation', 'Best first step', 'Why'],
      rows: [
        ['Under one year old, with invoice', 'Panasonic India support', 'Manufacturing defects are covered'],
        ['Extended plan still running', 'The plan provider', 'Outside repair may affect the plan'],
        ['Out of warranty, screen not broken', 'Free diagnosis at home', 'Board, sound and backlight faults are usually repairable'],
        ['Screen cracked', 'Compare a panel price with a new TV', 'Standard warranty normally excludes breakage'],
        ['Second-hand Panasonic TV', 'Independent repair', 'The warranty does not transfer to a new owner'],
      ],
    },
    preparationHeading: 'Four details that save a second trip',
    preparation: [
      'Model number and invoice date.',
      'Whether the fault shows on every input or only one app.',
      'Sector or society, tower and flat, and any gate-pass rule.',
      'Whether the TV is wall-mounted, and its screen size.',
    ],
    costHeading: 'Panasonic repair cost in Noida and Greater Noida',
    cost: `Prices are the same in both cities; the part and the screen size decide the bill. In the Delhi NCR market a software fix on a 32–43 inch smart TV is about ₹${repairBand('Software / firmware reset on smart TVs', 0)}, and new backlight strips on a 44–55 inch set are about ₹${repairBand('Backlight / LED strip replacement', 1)}, parts and labour included. We confirm your exact price after the free diagnosis.`,
    coverage: 'Panasonic TV repair covers Noida’s sectors, Noida Extension, Greater Noida and Greater Noida West, arranged from GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096. Call with your address and we will confirm the slot.',
    faqs: [
      { question: 'Is GR Solution an authorised Panasonic service centre in Noida?', answer: 'No. We are an independent repair service. For a TV under warranty, contact Panasonic India. We repair Panasonic TVs that are out of warranty.' },
      { question: 'How long is the Panasonic TV warranty in India?', answer: 'Panasonic India’s warranty page gives one year from the purchase date on the invoice for manufacturing defects. Check your own invoice and card for your model’s terms.' },
      { question: 'Do you repair Panasonic TVs in Greater Noida too?', answer: 'Yes. The same team covers Alpha, Beta, Gamma, Pari Chowk, Knowledge Park and Greater Noida West. Because the drive is longer, please send the model number before the visit.' },
      { question: 'My Panasonic smart TV is stuck on the logo. What should I do?', answer: 'Unplug it for a few minutes, remove any USB or HDMI devices and try once more. If it sticks again, it needs a check of the software, the power supply and the mainboard.' },
    ],
    cta: 'Share the model number, invoice date and your Noida or Greater Noida address, and we will tell you the right route.',
  },
  // 24 Dec 2026. Indexed, but 0 clicks from 112 impressions in 90 days (GSC) and about
  // 83% of its text matched Sony Noida. Demand (Keyword Planner, India, monthly): "sony
  // service center delhi" 1,600, "sony tv service center delhi" 480 (+50% YoY), "sony tv
  // red light blinking" 880, "... 6 times" 320, "sony tv motherboard price" 480.
  // Red-light facts: Sony support article 00011057 (count is mostly 2 to 8, meaning
  // differs by model, restart first, most cases need service). Warranty: sony.co.in
  // articles 00206932 and 00346354 (terms differ by model and offer). Model names:
  // Expert Reviews, April 2025. Local facts: cityLocalFacts.js. Prices: pricing.js.
  'sony-tv-repair-delhi': {
    reviewedAt: '2026-12-24',
    metaDescription: 'Need a Sony TV service centre in Delhi? We repair out-of-warranty Bravia TVs at home: red light blinking, no picture, lines. Free diagnosis. Independent.',
    answer: 'Looking for a Sony TV service centre in Delhi? If your Bravia is still under warranty, call Sony India first. If the warranty is over, GR Solution repairs it at your home anywhere in Delhi: red light blinking, sound but no picture, lines, or stuck on the Sony logo. Diagnosis is free and you get a written price before any paid work. We are independent and not a Sony-authorised service centre.',
    sections: [
      {
        heading: 'Red light blinking on your Sony TV? Count the blinks',
        paragraphs: [
          'A Bravia uses its red light to report a fault. It blinks a few times, pauses, then repeats. Sony’s support page says the count is usually between two and eight, and that the meaning changes from model to model. So a chart from the internet may be wrong for your TV, but your count and model number together are very useful to a technician.',
          'Try this once. Switch the TV off, pull the plug for a minute, remove every HDMI and USB device, and clear any dust from the vents. Then plug it in and start it. If the red light comes back, leave the TV off. Sony itself says most of these cases need a repair, and starting it again and again can make the damage worse.',
          'Send us a ten-second video of the light. We can see the count, match it to your model and bring the parts that usually go with it. Common causes are the backlight, the power board and the mainboard.',
        ],
      },
      {
        heading: 'Does it really need a new motherboard?',
        paragraphs: [
          'If someone has told you the motherboard is dead, check before you pay. Sometimes it is. But a weak power supply can cause the same restarts and the same frozen Sony logo, and it costs much less to fix. Ask any repairer which voltage was wrong and on which board.',
          `If the mainboard has failed, there are two ways forward: repair the board or replace it. In the Delhi NCR market this runs about ₹${repairBand('Mainboard / motherboard repair', 0)} on a 32–43 inch TV and ₹${repairBand('Mainboard / motherboard repair', 1)} on a 44–55 inch TV, parts and labour included. A power board is about ₹${repairBand('Power supply board repair or replacement', 0)} on the smaller sizes.`,
        ],
      },
      {
        heading: 'What your Sony model number tells us',
        paragraphs: [
          'Look at the label on the back of the set. Older Bravia TVs start with KDL, later 4K models with KD or XR, and Sony’s TVs since 2024 with a single K. The number that follows is the screen size, so KD-43X80L is a 43-inch TV and K-55S3 is a 55-inch one.',
          'The next letter matters too. An A after the size on older models means OLED, which has no backlight at all. An X means an LED TV, where a dark screen with good sound is usually a backlight job. Knowing this before we leave the workshop is often what makes a one-visit repair possible.',
        ],
      },
      {
        heading: 'Home visits across Delhi, from Mayur Vihar to Dwarka',
        paragraphs: [
          'Our workshop is in New Kondli, near Mayur Vihar Phase 3. Laxmi Nagar, Preet Vihar and the rest of East Delhi are our quickest visits. For South Delhi, West Delhi, Rohini and Dwarka we give you a time window, because crossing the city takes time and we would rather be honest about it.',
          'Delhi homes differ a lot. In a DDA flat or a builder floor without a lift, a 55-inch or larger Bravia should not go down the stairs unless it must, so we do as much as we can in your room. Tell us the floor, whether the TV is on the wall, and where we can park.',
        ],
      },
    ],
    table: {
      caption: 'Sony Bravia problems: what to try first and what usually fixes it',
      columns: ['What the TV does', 'Try this first', 'What usually fixes it'],
      rows: [
        ['Red light blinks, will not start', 'Unplug for a minute, remove all devices, try once', 'Backlight, power board or mainboard repair'],
        ['Sound is fine, screen is dark', 'Shine a torch at the screen from the side', 'New backlight strips if you can see a faint picture'],
        ['Stuck on the Sony or Google TV logo', 'Unplug, remove USB devices, try once', 'Software recovery, then power or mainboard repair'],
        ['Lines or half a picture', 'Open the TV menu and see if the lines cross it', 'T-Con board, panel bonding or a new panel'],
        ['Soundbar has no sound on HDMI ARC', 'Try another cable and check the ARC setting', 'A setting, the cable or an HDMI port repair'],
        ['Went off after a power cut', 'Try one other wall socket, then leave it unplugged', 'Power board repair'],
      ],
    },
    preparationHeading: 'Send us these on WhatsApp for a faster repair',
    preparation: [
      'A photo of the label on the back, with the full Sony model number.',
      'A short video of the problem, with the red light in view.',
      'Your area in Delhi, the floor, and whether there is a lift.',
      'The bill, if the TV may still be under warranty.',
    ],
    costHeading: 'Sony TV repair cost in Delhi',
    cost: `The failed part and the screen size decide the price. Backlight strips cost about ₹${repairBand('Backlight / LED strip replacement', 0)} on a 32–43 inch Bravia and ₹${repairBand('Backlight / LED strip replacement', 1)} on a 44–55 inch one, parts and labour included. If the screen is broken, an LED panel for a 44–55 inch TV is about ₹${panelBand('LED', 1)}, so compare that with a new set. These are Delhi NCR market ranges. Your price is fixed in writing after we check the TV.`,
    coverage: 'We visit homes and offices in East, South, West, North and Central Delhi, seven days a week. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096. Repairs carry a 90-day service warranty where applicable, and the terms are written on your estimate.',
    faqs: [
      { question: 'Is GR Solution a Sony service centre in Delhi?', answer: 'No. We are an independent TV repair service in New Kondli, East Delhi. Contact Sony India for warranty repairs. We repair Sony Bravia TVs that are out of warranty, at your home.' },
      { question: 'What does it mean when a Sony TV blinks red 6 times?', answer: 'It means the TV has found a fault and stopped itself. Sony says the meaning of the count differs by model, so six blinks does not point to the same part on every Bravia. Tell us the count and the model number and we will check the right section first.' },
      { question: 'How do I know if my Sony TV is still under warranty?', answer: 'Check the date on your bill and the warranty card. Sony India’s cover depends on the model and on any offer when you bought it, and an extended plan may add more years. If you are not sure, ask Sony India before anyone opens the TV.' },
      { question: 'How much does a Sony TV motherboard repair cost in Delhi?', answer: `In the Delhi NCR market, about ₹${repairBand('Mainboard / motherboard repair', 0)} for 32–43 inch and ₹${repairBand('Mainboard / motherboard repair', 1)} for 44–55 inch TVs, parts and labour included. We test the power supply first, because it can cause the same symptoms.` },
      { question: 'Do you repair Sony TVs in South Delhi, Dwarka and Rohini?', answer: 'Yes, we cover all of Delhi. Those areas are across the city from our workshop, so we agree a time window with you when you book.' },
    ],
    cta: 'Send the model number and a short video of the problem on WhatsApp. We will tell you the likely cause and arrange a visit in Delhi.',
  },
  // 24 Dec 2026. Indexed, 0 clicks from 5 impressions in 90 days (GSC); mostly the same
  // text as the other Sony pages. Demand (Keyword Planner, India, monthly): "sony service
  // center greater noida" 70, "sony tv no sound" 170 (+53% YoY). Topics are kept apart from
  // Sony Delhi (red light, motherboard) and Sony Ghaziabad (screen). Sound checks: Sony
  // support article 00023579. Restart and reset: Sony articles 00171297 and 00280396.
  // Local facts: cityLocalFacts.js. Prices: pricing.js.
  'sony-tv-repair-greater-noida': {
    reviewedAt: '2026-12-24',
    metaDescription: 'Sony TV repair in Greater Noida at your home: no sound, restarting, stuck apps or dead after a power cut. Free diagnosis, written price. Independent.',
    answer: 'GR Solution repairs Sony Bravia TVs at home in Greater Noida and Greater Noida West once the Sony warranty is over. Because it is a long drive, we first check the problem with you on a call or WhatsApp video. Some sound and software problems can be solved that way without a visit. If we do come, diagnosis is free and the price is written down before any paid work. We are not a Sony-authorised service centre.',
    sections: [
      {
        heading: 'Picture is fine but there is no sound',
        paragraphs: [
          'Start with the setting that catches most people out. If a soundbar was ever connected, the TV may still be sending its sound there. Open Settings, find Sound or Display & Sound, and set the speakers to TV Speakers. Pull out anything plugged into the headphone socket as well, because on some models it silences the TV.',
          'Next, play something from an app on the TV itself. If the app has sound and your set-top box does not, the box or its cable is at fault. If nothing has sound, not even the apps, the speakers or the audio circuit need testing.',
          `An audio repair usually costs about ₹${repairBand('Audio / speaker circuit repair', 0)} on a 32–43 inch TV and ₹${repairBand('Audio / speaker circuit repair', 1)} on a 44–55 inch one in Delhi NCR, parts and labour included.`,
        ],
      },
      {
        heading: 'Google TV is slow, freezes or keeps restarting',
        paragraphs: [
          'Restart the TV properly first. Hold the power button on the remote until a menu appears or the TV restarts. Turning it off normally only puts it to sleep, so a stuck app can still be stuck when you switch it on again.',
          'If one app fails and the others work, update or reinstall that app. If every app is slow, check how much storage is left and remove the ones you never open. A factory reset is the last step. It wipes your accounts, apps and picture settings, so write down your Wi-Fi password and logins before you try it.',
          'A TV that restarts while you are only watching the set-top box is a different matter. That points away from the apps and towards the power supply or the mainboard, and a reset will not cure it.',
        ],
      },
      {
        heading: 'Inverter at home? Watch what happens at the changeover',
        paragraphs: [
          'Greater Noida gets its electricity from NPCL, a private company, and many houses in the Alpha, Beta, Gamma and Delta sectors have their own inverter. An old or weak inverter can give an uneven supply, and a TV’s power board is one of the parts that suffers.',
          'Notice when your Sony goes off. If it happens at the moment the house moves to the inverter, or back to the mains, tell us. Ask an electrician to check the inverter too. If we fix only the TV and the supply stays bad, the new part is at risk.',
        ],
      },
    ],
    table: {
      caption: 'Can it be sorted on a call, or does it need a visit?',
      columns: ['Sony TV problem', 'What we ask you to check', 'Visit needed?'],
      rows: [
        ['No sound from the TV speakers', 'Speaker setting, headphone socket, one TV app', 'Only if every source is silent'],
        ['One app will not open', 'Update the app, then restart the TV', 'Usually not'],
        ['Remote does nothing', 'New batteries, then the button on the TV', 'If the TV button does not work either'],
        ['Set-top box or console not detected', 'Another HDMI port and another cable', 'If no HDMI port works'],
        ['Restarts on every source', 'Unplug for a minute, remove USB devices', 'Yes'],
        ['Dead after a power cut or changeover', 'One other socket, then leave it unplugged', 'Yes'],
      ],
    },
    preparationHeading: 'Before we drive to Greater Noida',
    preparation: [
      'Send the model number from the back label, so we can check for parts before we leave.',
      'Tell us your sector and house number, or your society, tower and gate in Greater Noida West.',
      'For a hostel or campus in Knowledge Park, ask what the gate needs to let a technician in.',
      'Tell us if you have an inverter, a stabiliser or a generator connection.',
    ],
    costHeading: 'Sony TV repair cost in Greater Noida',
    cost: `Smaller faults cost less than most people expect. In the Delhi NCR market, a software repair on a 44–55 inch TV is about ₹${repairBand('Software / firmware reset on smart TVs', 1)}, an HDMI port about ₹${repairBand('HDMI / input port repair', 1)} and a power board about ₹${repairBand('Power supply board repair or replacement', 1)}, parts and labour included. We confirm your price in writing after the free diagnosis, and you decide before any work starts.`,
    coverage: 'We come to Alpha, Beta, Gamma, Delta, Pari Chowk, Knowledge Park, Techzone and Greater Noida West. It is usually a 35–45 km drive from our workshop, so please book ahead. We repair at your home wherever the fault allows, which saves a large screen a long journey. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096.',
    faqs: [
      { question: 'Is there a Sony service centre in Greater Noida?', answer: 'For a TV under warranty, ask Sony India for its nearest authorised centre. GR Solution is not one. We are an independent repairer and come to your home in Greater Noida for Sony TVs that are out of warranty.' },
      { question: 'Why does my Sony TV have a picture but no sound?', answer: 'Often the TV is still set to send sound to a soundbar. Set the speakers to TV Speakers and try an app on the TV. If every source is silent, the speakers or the audio circuit need checking.' },
      { question: 'Will a factory reset stop my Sony TV from restarting?', answer: 'Only if software is the cause. A reset erases your accounts and settings, and it cannot repair a weak power supply or a faulty mainboard. Speak to us before you try it.' },
      { question: 'Do you come to Greater Noida West for Sony TV repair?', answer: 'Yes. Send your society, tower and flat number, and arrange the gate entry. If the TV has to be moved, we will also need the service lift.' },
    ],
    cta: 'Send a short video of the problem and your Sony model number on WhatsApp. We will tell you if it needs a visit and agree a time in Greater Noida.',
  },
  // 24 Dec 2026. Indexed, 0 clicks from 2 impressions in 90 days (GSC). Demand (Keyword
  // Planner, India, monthly): "sony service center ghaziabad" 320, "sony tv service center
  // ghaziabad" 40, "sony tv screen repair" 720, "sony tv panel price" 260, "sony tv lines on
  // screen" 170 (+91% YoY). Lines and the HOME-menu test: Sony support article 00032635.
  // Physical damage outside warranty: sony.co.in article 00206932. Same-day visits in
  // Ghaziabad: siteConfig.sameDayVisitAreas. Local facts: cityLocalFacts.js.
  'sony-tv-repair-ghaziabad': {
    reviewedAt: '2026-12-24',
    metaDescription: 'Looking for a Sony service centre in Ghaziabad? We repair out-of-warranty Sony TVs at home: screen lines, black screen, broken panel. Same-day visits.',
    answer: 'Need a Sony service centre in Ghaziabad for a TV with lines, a dark picture or a cracked screen? Sony’s own centres handle warranty repairs. For a TV that is out of warranty, GR Solution comes to your home, with same-day visits available across Ghaziabad. We find out whether the screen can be repaired or needs a new panel, and give you a written price first. We are independent and not authorised by Sony.',
    sections: [
      {
        heading: 'Lines on your Sony TV screen: do the HOME button test',
        paragraphs: [
          'Press HOME on the remote and look at the menu. If the lines disappear, your TV screen is probably fine. The set-top box, its cable or that HDMI port is causing them, so change the cable and try another port.',
          'If the lines run across the menu too, the TV needs a repair. That is also the test Sony gives its own customers. It does not mean you must buy a new panel. The fault can be on the T-Con board, which feeds the picture to the screen, or in the thin strips bonded to the edge of the panel.',
          `A T-Con board costs about ₹${repairBand('T-Con board repair or replacement', 0)} on a 32–43 inch TV and ₹${repairBand('T-Con board repair or replacement', 1)} on a 44–55 inch one in Delhi NCR, including labour. That is far below the price of most panels, so ask for it to be tested first.`,
        ],
      },
      {
        heading: 'Cracked or broken Sony screen: is it worth fixing?',
        paragraphs: [
          'A toy, a cricket ball or a knock while cleaning can crack the panel inside even when the front looks almost normal. You may see a spider-web mark, black patches, or lines that all start from one point. Sony India’s standard warranty does not cover physical damage to the screen, so this is normally a paid repair wherever you go.',
          `A cracked panel cannot be repaired. It has to be replaced. For an LED model that costs about ₹${panelBand('LED', 0)} in the 32–43 inch sizes and ₹${panelBand('LED', 1)} in the 44–55 inch sizes, with fitting. If a similar new TV costs only a little more, we will tell you to buy the new one.`,
        ],
      },
      {
        heading: 'Black screen, but you can still hear the TV',
        paragraphs: [
          'If you can hear the programme, much of the TV is still working. In a dark room, hold a phone torch close to the screen and look for a faint picture. If you can see one, the panel is showing an image and the light behind it has gone out.',
          'The LED strips behind the panel wear out with use, and a family TV that runs from morning to night gets there sooner. Turning the backlight setting down a little once it is repaired puts less strain on the new strips. If there is no faint picture, we check the T-Con board and the mainboard next.',
        ],
      },
    ],
    table: {
      caption: 'What you see on the Sony screen, and what it usually means',
      columns: ['On the screen', 'Usual cause', 'New panel needed?'],
      rows: [
        ['Lines on one HDMI input only', 'Cable, set-top box or port', 'No'],
        ['Lines on every input and the menu', 'T-Con board or panel edge bonding', 'Not always'],
        ['Spider-web crack or black patches', 'Panel broken inside', 'Yes'],
        ['Faint picture under a torch', 'Backlight strips', 'No'],
        ['One side darker than the other', 'Part of the backlight', 'Usually not'],
        ['Double image or washed-out colours', 'T-Con board, sometimes the panel', 'Not always'],
      ],
    },
    preparationHeading: 'What to send us before the visit',
    preparation: [
      'One photo of the whole screen with the HOME menu open, taken from straight in front.',
      'One photo of the label on the back, so we can check the panel part number and price.',
      'Your society or colony, the floor, and whether the lift works.',
      'Please do not press on the lines or tape the screen. Pressure can spread the damage.',
    ],
    costHeading: 'Sony screen repair cost in Ghaziabad',
    cost: `It depends on which part has failed. Going by Delhi NCR market prices for a 44–55 inch LED Sony, a T-Con repair is about ₹${repairBand('T-Con board repair or replacement', 1)}, new backlight strips about ₹${repairBand('Backlight / LED strip replacement', 1)} and a full panel about ₹${panelBand('LED', 1)}. OLED panels cost much more, from about ₹${panelBand('OLED', 1)} at that size. Checking is free, so you will know which one you need before you spend anything.`,
    coverage: 'Kaushambi, Vaishali, Vasundhara and Indirapuram are a short trip from our workshop. Sahibabad is also covered; please share a clear landmark. Raj Nagar Extension and Crossings Republik take longer to reach, so call early in the day. Workshop: GR Solution, C-4/102, Pocket C 3, New Kondli, Kondli, Delhi 110096.',
    faqs: [
      { question: 'Are you the Sony service centre in Ghaziabad?', answer: 'No. GR Solution is an independent repairer based in New Kondli, just across the Delhi border. Call Sony India if your TV is under warranty. Call us if the warranty is over.' },
      { question: 'Can vertical lines on a Sony TV be repaired without a new panel?', answer: 'Sometimes. If the T-Con board or the bonding on the panel edge has failed, it can often be repaired. If the panel is cracked inside, only a new panel will remove the lines.' },
      { question: 'What is the price of a Sony TV panel in Ghaziabad?', answer: `Delhi NCR market prices for LED panels are about ₹${panelBand('LED', 0)} for 32–43 inch and ₹${panelBand('LED', 1)} for 44–55 inch, with fitting. The exact price depends on your model number and whether the panel is available.` },
      { question: 'Does Sony’s warranty cover a broken screen?', answer: 'Sony India’s standard warranty excludes physical damage to the screen, including cracks inside the panel. A separate protection plan may be different, so check its papers or ask Sony.' },
      { question: 'Can you come the same day in Indirapuram or Vaishali?', answer: 'Yes, same-day visits are available across Ghaziabad. We confirm the time when you call. If your TV needs a panel or a special part, fitting it can take another visit.' },
    ],
    cta: 'Send a photo of the screen with the HOME menu open, plus your model number. We will tell you what it is likely to be and confirm a visit in Ghaziabad.',
  },
};

export function getServicePageRevision(slug) {
  return servicePageRevisions[slug];
}
