// One web page per service, so people can find and share each one.
// u: web address, s: service in services.js, o: options chosen on arrival {position: choice}, n: heading if different.
// t: title in search results (up to 60 letters). d: description under it (up to 155 letters).
const PAGES=[
 {u:'national-id-card',s:'id',t:'Get a national ID card in Eswatini: documents and fees',d:'What to bring, what it costs and where to go for a first, corrected or replacement Eswatini ID card. Office map and checklist.'},
 {u:'lost-id-card',s:'id',o:{2:2},n:'Replace a lost ID card',t:'Lost your ID in Eswatini? How to replace it',d:'Steps to replace a lost Eswatini national ID card: which offices to visit, in what order, what to bring and the published fee.'},
 {u:'passport',s:'passport',t:'Eswatini passport: documents, fees and where to apply',d:'How to apply for or renew an Eswatini international passport: documents, published fees and the offices to visit, in order.'},
 {u:'travel-document',s:'travel',t:'Eswatini travel document: fees and how to apply',d:'How to get an Eswatini travel document for SADC travel: documents for adults and children, fees by size and offices to visit.'},
 {u:'birth-certificate',s:'birth',t:'Register a birth in Eswatini: documents and steps',d:'How to register a baby within 60 days in Eswatini: the documents parents need and which offices to visit, in order.'},
 {u:'late-birth-registration',s:'latebirth',t:'Late birth registration in Eswatini: fees and steps',d:'Registering a birth after 60 days in Eswatini: the affidavit, documents, offices and published fees by age.'},
 {u:'marriage-certificate',s:'marriage',t:'Register a marriage in Eswatini: documents and fees',d:'How to register a civil or Swazi law and custom marriage in Eswatini: documents, deadlines, fees and offices to visit.'},
 {u:'death-certificate',s:'death',t:'Register a death in Eswatini: documents and steps',d:'How to register a death within 60 days in Eswatini: which documents are needed for a death in hospital, at home or elsewhere.'},
 {u:'certificate-copies',s:'copies',t:'Replace a birth, marriage or death certificate in Eswatini',d:'How to get a certified copy of an Eswatini birth, marriage or death certificate: published fees and where to go.'},
 {u:'learners-licence',s:'learner',t:"Learner's licence in Eswatini: steps and fees",d:"How to get a learner's driving licence in Eswatini: forms, eye test, documents, fees and the offices to visit, in order."},
 {u:'drivers-licence',s:'driver',t:"Driver's licence in Eswatini: test, documents and fees",d:"How to get a full driver's licence in Eswatini for light or heavy vehicles: the test, documents, fees and offices."},
 {u:'change-vehicle-ownership',s:'transfer',t:'Change of car ownership in Eswatini: steps and fees',d:'How to transfer a vehicle in Eswatini: form TF131, police clearance, roadworthiness, tax clearance, fees and offices.'},
 {u:'register-imported-car',s:'vehicle',t:'Register an imported car in Eswatini: documents and steps',d:'How to register a new or second-hand car from South Africa or elsewhere in Eswatini: customs, police and tax clearance.'},
 {u:'lost-blue-book',s:'bluebook',t:'Lost Blue Book in Eswatini: how to replace it',d:'How to get a duplicate vehicle Blue Book in Eswatini: the police report, form TF131, documents and fee.'},
 {u:'register-company',s:'company',t:'Register a company in Eswatini: steps and fees',d:'How to register a private company in Eswatini: the steps, documents, fees by capital and offices to visit, in order.'},
 {u:'trading-licence',s:'trade',t:'Trading licence in Eswatini: documents and how to apply',d:'How to apply for an individual trading licence in Eswatini in town, on a farm or on Swazi Nation Land: documents and offices.'},
 {u:'tax-number',s:'tin',t:'Get a tax number (TIN) in Eswatini: documents and offices',d:'How to register with the Eswatini Revenue Service for a TIN as a sole trader, individual or company: documents and offices.'}
];
const HOME={t:'Indlela Eswatini: which office, what to bring, what it costs',d:'Getting an ID, passport, licence or certificate in Eswatini? See which offices to visit, in order, with documents and fees. Not a government website.'};
