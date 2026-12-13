const QUESTIONS = [
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A 55-year-old woman with no risk factors presents with pleuritic chest pain; her Wells score is low and pretest probability for PE is estimated at 5%. A D-dimer returns positive. What is the best interpretation of this result?",
    "options": {
      "A": "The positive result likely reflects a false positive because pretest probability was low",
      "B": "The positive result confirms PE because D-dimer is highly specific for thrombus",
      "C": "The positive result should be ignored entirely because D-dimer lacks any clinical value",
      "D": "The positive result mandates anticoagulation because any positive test rules PE in"
    },
    "answer": "A",
    "explanation": "D-dimer has low specificity, so in a low-prevalence population a positive result is more likely a false positive than true disease, meaning further imaging (e.g., CT angiography) rather than immediate treatment is warranted. One of the other choices is wrong because D-dimer is sensitive, not specific, so it is not confirmatory. Another choice is wrong because D-dimer remains useful for ruling out disease when negative in low-probability patients. The remaining choice is wrong because treatment thresholds should not be crossed based on a single low-specificity positive test in a low-probability patient.",
    "id": 1
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A resident evaluates a 62-year-old diabetic man with isolated nausea and diaphoresis but no chest pain, and does not consider acute coronary syndrome because no chest pain 'illness script' was triggered. Which reasoning failure best explains this miss?",
    "options": {
      "A": "Framing effect introduced by a referring clinician's triage note",
      "B": "Outcome bias from a previously observed bad outcome in a similar patient",
      "C": "Failure to trigger the correct illness script due to an atypical presentation",
      "D": "Hindsight bias applied retrospectively during later case review discussion"
    },
    "answer": "C",
    "explanation": "The vignette describes a classic atypical presentation (silent ischemia in diabetic autonomic neuropathy) failing to activate the stored pattern-matching template that assumes typical chest pain, which is the chapter's core example of illness-script failure. Outcome bias and hindsight bias apply to retrospective case review, not real-time missed recognition. Framing effect requires an external label anchoring the clinician, which is not described here.",
    "id": 2
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A 40-year-old man is referred to a clinic with a triage note stating 'rule out anxiety' after reporting fatigue and diffuse pain. The receiving physician orders only reassurance and no further workup. Which cognitive phenomenon best explains this outcome?",
    "options": {
      "A": "A framing effect from the referring note anchoring the differential early",
      "B": "Availability bias driven by a recently discussed similar teaching case",
      "C": "Outcome bias caused by a previously documented adverse patient event",
      "D": "Diagnosis momentum inherited from a longstanding outpatient problem list"
    },
    "answer": "A",
    "explanation": "The triage label 'rule out anxiety' anchored the receiving clinician's differential before independent evaluation, which is the chapter's specific example of a framing effect narrowing workup for nonspecific complaints. Availability bias would require recent personal exposure to a specific diagnosis, not an external label. Outcome bias concerns retrospective judgment of past decisions, and diagnosis momentum requires a label already fixed earlier in this same care episode, not a first referral note.",
    "id": 3
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A 28-year-old woman has a pretest probability for a rare but dangerous diagnosis so low that even a positive confirmatory test would likely represent a false positive given the low base rate. According to test and treatment threshold logic, what is the appropriate next step?",
    "options": {
      "A": "Treat empirically because her probability already exceeds the treatment threshold",
      "B": "Order the confirmatory test because any risk of missing disease requires it",
      "C": "Forgo testing because her probability lies below the testing threshold",
      "D": "Repeat the history and exam indefinitely until certainty is reached"
    },
    "answer": "C",
    "explanation": "When pretest probability falls below the testing threshold, even a positive result is more likely a false positive than true disease, so testing is not warranted and would not change management. One of the other choices ignores the mathematics of low base rates and low specificity. Another choice is incorrect because her probability is far below, not above, the treatment threshold. The remaining choice is not a recognized threshold-based strategy and does not resolve the decision.",
    "id": 4
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A clinician orders a test with a likelihood ratio of 1.3 in a patient with an intermediate pretest probability, and the result returns positive. How should this result affect clinical decision-making?",
    "options": {
      "A": "It should substantially raise probability because any positive result is meaningful",
      "B": "It should barely change management because the likelihood ratio is near 1",
      "C": "It should be treated as diagnostic because the test result was clearly positive",
      "D": "It should trigger immediate treatment regardless of the starting probability"
    },
    "answer": "B",
    "explanation": "A likelihood ratio close to 1 carries little diagnostic weight and should not meaningfully shift post-test probability, regardless of how confidently the result is reported. One of the other choices and D incorrectly assume a positive label alone conveys diagnostic weight rather than the underlying likelihood ratio. Another choice confuses a qualitatively 'positive' result with genuine diagnostic sufficiency, which depends on the ratio, not the label.",
    "id": 5
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A senior clinician quickly diagnoses classic shingles by pattern recognition alone and treats without confirmatory testing, while a similar-appearing rash in an atypical distribution prompts further workup in another patient. What principle justifies this differing approach?",
    "options": {
      "A": "Empiric treatment is appropriate only when sensitivity of testing is poor",
      "B": "Confirmatory testing is always unnecessary once any pattern is recognized",
      "C": "Illness scripts should never be applied without a validated decision rule",
      "D": "Pretest probability already exceeds the treatment threshold in the classic case"
    },
    "answer": "D",
    "explanation": "When a presentation is classic enough that pretest probability already exceeds the treatment threshold, further testing would not change management, justifying empiric treatment, whereas an atypical presentation with lower certainty falls between thresholds and warrants confirmation. One of the other choices overgeneralizes and ignores that testing is still needed when probability is uncertain. Another choice is false since illness scripts are used constantly without formal rules. The remaining choice misstates the rationale, which is about probability thresholds, not test sensitivity alone.",
    "id": 6
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A 70-year-old man presents with fatigue as his only complaint. Which framework does this chapter recommend for organizing the initial differential for this nonlocalized symptom?",
    "options": {
      "A": "A strict anatomic approach organized only by single organ location",
      "B": "A systems-based approach grouping causes by physiologic system involved",
      "C": "A purely alphabetical listing of every disease that can cause fatigue",
      "D": "A random-order checklist generated independent of prevalence or danger"
    },
    "answer": "B",
    "explanation": "For non-localized complaints like fatigue, the chapter recommends the systems-based approach, grouping causes by physiologic system rather than a single anatomic site. The anatomic approach works better for localized complaints such as chest or abdominal pain, not diffuse symptoms. An alphabetical or random listing ignores prevalence and danger, which the chapter emphasizes as essential ordering principles.",
    "id": 7
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "After generating an anatomic differential for chronic abdominal pain, a clinician deliberately checks for medication effects and psychiatric contributors before finalizing the list. What purpose does this final step serve?",
    "options": {
      "A": "It functions as a completeness check for categories lacking a natural anatomic home",
      "B": "It replaces the need for any anatomic or systems-based organization entirely",
      "C": "It is required only when a validated clinical decision rule is unavailable",
      "D": "It substitutes for red-flag screening otherwise performed earlier in the visit"
    },
    "answer": "A",
    "explanation": "The VINDICATE-style mnemonic check functions as a completeness check after an anatomic or systems-based list is built, specifically catching iatrogenic, factitious, or psychiatric contributors that lack a single organ-system home. It does not replace the anatomic method, which is used first for speed. It is unrelated to whether a validated decision rule exists, and it is distinct from red-flag screening, which addresses danger rather than completeness.",
    "id": 8
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A young, otherwise healthy patient technically meets criteria for a CT scan under a validated head injury decision rule, but her calculated risk sits at the very lowest end of the rule's inclusion range. What does this chapter suggest as a reasonable alternative to reflexive imaging?",
    "options": {
      "A": "Mandatory imaging because meeting any criteria requires the scan be performed",
      "B": "A shared decision-making discussion weighing marginal benefit against imaging risk",
      "C": "Complete disregard of the decision rule since she is young and low-risk overall",
      "D": "Deferring the decision entirely to the radiology department for final judgment"
    },
    "answer": "B",
    "explanation": "The chapter explicitly notes that for patients at the low end of a decision rule's inclusion range, shared decision-making about marginal diagnostic benefit versus cumulative risk is a reasonable, guideline-endorsed alternative to reflexive testing. Mandatory imaging ignores the nuance the chapter highlights about marginal benefit. Disregarding the rule entirely is not supported, since the rule still informs the discussion. Deferring to radiology misrepresents where this clinical judgment resides.",
    "id": 9
  },
  {
    "chapter": 1,
    "domain": "Foundations",
    "question": "A clinician documents only 'likely musculoskeletal back pain' in the chart, without recording which alternative diagnoses were considered or why they were excluded. What downstream problem does this chapter identify with this documentation practice?",
    "options": {
      "A": "It guarantees a diagnostic anchoring error will occur at the next visit",
      "B": "The documentation violates test and treatment threshold logic automatically",
      "C": "A later clinician cannot tell if alternatives were ruled out or never considered",
      "D": "It is only problematic if the patient's symptoms fully resolve afterward"
    },
    "answer": "C",
    "explanation": "The chapter emphasizes that recording only a final impression, without the differential considered and reasoning for exclusion, makes it hard for a subsequent clinician to know whether a diagnosis was genuinely ruled out or simply never considered, which matters if the complaint recurs. This is a communication and documentation issue, not a direct violation of threshold logic. It does not guarantee a future anchoring error, and the problem exists regardless of whether symptoms later resolve.",
    "id": 10
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 44-year-old woman has had daily fevers above 38.5°C for five weeks. Outpatient evaluation with blood cultures, chest imaging, and basic serologies over three visits has found no cause. Which criterion is required to classify this as classic fever of unknown origin?",
    "options": {
      "A": "Fever above 38.3°C for over three weeks confirmed only by rectal thermometry",
      "B": "Fever above 38.3°C for over one week despite a single outpatient visit",
      "C": "Fever above 39.0°C for over three weeks with a normal chest radiograph",
      "D": "Fever above 38.3°C for over three weeks without diagnosis after reasonable evaluation"
    },
    "answer": "D",
    "explanation": "Classic FUO, per Petersdorf and Beeson as refined by Durack and Street, requires temperature above 38.3°C on multiple occasions, duration beyond three weeks, and failure to reach a diagnosis after a reasonable initial workup. One of the other choices is wrong because one week is far too short a duration to meet the definition. Another choice is wrong because the definition uses 38.3°C, not 39.0°C, and does not require a normal chest film specifically. The remaining choice is wrong because the definition does not specify a particular thermometry route.",
    "id": 11
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 68-year-old man develops fever on hospital day 4 for a hip fracture repair. He was afebrile and had no signs of infection on admission. Which category of FUO does this represent, and what should top the differential?",
    "options": {
      "A": "HIV-associated FUO, favoring disseminated Mycobacterium avium complex disease",
      "B": "Classic FUO, favoring lymphoma or extrapulmonary tuberculosis instead",
      "C": "Neutropenic FUO, requiring empiric antifungal therapy immediately today",
      "D": "Nosocomial FUO, favoring drug fever, thromboembolism, or C. difficile colitis"
    },
    "answer": "D",
    "explanation": "Fever developing after 48 hours of hospitalization in a patient not febrile or incubating infection at admission defines nosocomial FUO, where drug fever, venous thromboembolism, C. difficile colitis, and catheter infection are prioritized. One of the other choices is wrong because classic FUO applies to ambulatory or admitted patients evaluated for prolonged fever from the outset, not new inpatient fever. Neutropenic FUO is wrong because neutropenic FUO requires a specific neutrophil count threshold, which is not mentioned here. The remaining choice is wrong because there is no indication of HIV infection in this vignette.",
    "id": 12
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 29-year-old woman has three weeks of quotidian high spiking fevers, an evanescent salmon-colored rash that appears with each spike, arthralgias, and a ferritin level ten times the upper limit of normal. Infectious and malignancy workups are negative. Which diagnosis best fits this pattern?",
    "options": {
      "A": "Disseminated histoplasmosis from an unrecognized travel exposure",
      "B": "Infective endocarditis with culture-negative organisms",
      "C": "Adult-onset Still's disease",
      "D": "Hodgkin lymphoma with cyclical Pel-Ebstein fever pattern"
    },
    "answer": "C",
    "explanation": "Quotidian spiking fever, an evanescent salmon rash coinciding with fever spikes, arthralgia, and a markedly elevated ferritin with negative infectious and malignancy evaluation is the classic presentation of adult-onset Still's disease. One of the other choices is wrong because endocarditis typically shows valvular or embolic findings, not a salmon rash tied to fever spikes. Another choice is wrong because histoplasmosis does not produce this specific rash-and-ferritin pattern. The remaining choice is wrong because Hodgkin lymphoma classically causes Pel-Ebstein fevers and night sweats, not an evanescent salmon rash, and malignancy was excluded here.",
    "id": 13
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 62-year-old man with weight loss and unexplained fever undergoes contrast-enhanced CT of the abdomen, revealing a small enhancing renal mass. He has no flank pain or hematuria. Which mechanism explains why this tumor can cause FUO even while small?",
    "options": {
      "A": "Paraneoplastic autoimmune vasculitis affecting the renal vasculature",
      "B": "Direct bacterial seeding of renal tissue from occult bacteremia",
      "C": "Obstruction of the ureter causing infected hydronephrosis and abscess",
      "D": "Cytokine release including interleukin-6 from tumor necrosis drives fever"
    },
    "answer": "D",
    "explanation": "Renal cell carcinoma is a classically silent cause of FUO because it can produce fever through tumor necrosis and cytokine release, particularly interleukin-6, even when small and otherwise asymptomatic. One of the other choices is wrong because the fever mechanism is cytokine-mediated, not infectious seeding. Another choice is wrong because there is no mention of obstruction or hydronephrosis in this case. The remaining choice is wrong because this mechanism is not the recognized explanation for renal cell carcinoma-associated fever.",
    "id": 14
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 71-year-old woman has two weeks of low-grade fever, scalp tenderness, and jaw pain while chewing, but no headache or visual changes. Temporal artery pulses feel diminished. Why is prompt recognition of this presentation critical?",
    "options": {
      "A": "Because delayed treatment risks irreversible vision loss from arteritis",
      "B": "Because delayed treatment risks progression to septic embolic stroke",
      "C": "Because delayed treatment risks rapid deterioration into cerebral malaria",
      "D": "Because delayed treatment risks conversion to necrotizing soft tissue infection"
    },
    "answer": "A",
    "explanation": "This presentation is consistent with giant cell arteritis, which can present with fever and constitutional symptoms alone and is vision-threatening, so glucocorticoids should not be delayed once suspected. One of the other choices describes endocarditis, which is not suggested by these findings. Another choice describes malaria, which requires a travel history not present here. The remaining choice describes necrotizing soft tissue infection, which requires skin or soft tissue findings absent in this vignette.",
    "id": 15
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 55-year-old man with a prosthetic aortic valve presents with three weeks of low-grade fever and malaise. Exam reveals painful nodules on his fingertips and painless macules on his soles. Applying the modified Duke criteria, what should happen next?",
    "options": {
      "A": "Reassure the patient since prosthetic valves rarely become infected later",
      "B": "Start empiric antifungal therapy and defer any culture collection entirely",
      "C": "Pursue temporal artery biopsy given his age and constitutional symptoms",
      "D": "Obtain blood cultures and echocardiography before dismissing the diagnosis"
    },
    "answer": "D",
    "explanation": "Osler nodes and Janeway lesions plus a prosthetic valve and unexplained fever strongly suggest endocarditis, and the modified Duke criteria require blood cultures and echocardiography before this diagnosis is dismissed. One of the other choices is wrong because empiric antifungals without cultures would sacrifice diagnostic yield and are not the first step. Another choice is wrong because temporal artery biopsy is used for giant cell arteritis, not suggested here. The remaining choice is wrong because prosthetic material is a known nidus for occult infection and warrants active investigation.",
    "id": 16
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 34-year-old man undergoing chemotherapy has an absolute neutrophil count of 300/microL and a single temperature of 38.4°C with no localizing symptoms. What is the most appropriate immediate management step?",
    "options": {
      "A": "Obtain a CT chest, abdomen, and pelvis before deciding on antibiotic therapy",
      "B": "Draw blood cultures and start empiric broad-spectrum antibiotics within an hour",
      "C": "Await culture results over 48 hours to select a targeted antibiotic regimen",
      "D": "Order inflammatory markers first to confirm an active infectious process"
    },
    "answer": "B",
    "explanation": "Neutropenic fever is defined by a single temperature of 38.3°C or higher with an ANC below 500/microL and mandates empiric broad-spectrum antibiotics within about one hour after cultures are drawn, since localizing signs are absent and deterioration can occur within hours. One of the other choices is wrong because imaging should never delay empiric treatment in this scenario. Another choice is wrong because waiting for culture results reverses the required treat-the choice “Draw blood cultures and start empiric broad-spectrum antibiotics within an hour”. The remaining choice is wrong because inflammatory markers are nonspecific and do not guide the urgent decision to treat.",
    "id": 17
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 26-year-old man presents with fever and rapidly spreading erythema of the leg with pain markedly out of proportion to exam findings, plus a few bullae and crepitus. What should guide immediate management?",
    "options": {
      "A": "Urgent surgical evaluation for debridement without waiting for imaging",
      "B": "Blood cultures followed by imaging before any surgical consultation",
      "C": "Outpatient oral antibiotics with close follow-up within 48 hours",
      "D": "Watchful waiting with serial exams given the low pretest probability"
    },
    "answer": "A",
    "explanation": "Pain disproportionate to exam findings, rapidly spreading erythema, bullae, and crepitus suggest necrotizing soft tissue infection, where surgical debridement is the definitive intervention and imaging must never delay surgical evaluation. One of the other choices is wrong because imaging should not be prioritized ahead of emergent surgical consultation in this scenario. Another choice is wrong because oral outpatient therapy is inadequate for a surgical emergency with systemic toxicity risk. The remaining choice is wrong because watchful waiting is inappropriate given the high mortality risk of delayed debridement.",
    "id": 18
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "A 40-year-old man returns from a two-week trip to a malaria-endemic region and develops fever eight days later. An initial thick and thin smear is negative but he remains symptomatic and clinical suspicion is high. What is the most appropriate next step?",
    "options": {
      "A": "Begin empiric antibiotics for presumed typhoid fever without further testing",
      "B": "Proceed directly to FDG-PET-CT to search for an occult malignancy",
      "C": "Repeat the malaria smear rather than assuming the diagnosis is excluded",
      "D": "Discharge the patient since a negative smear reliably excludes malaria"
    },
    "answer": "C",
    "explanation": "In a returning traveler, a single negative smear does not exclude malaria, and repeat thick and thin smears are warranted when suspicion remains high, since malaria can progress rapidly to severe disease if missed. One of the other choices is wrong because PET-CT is reserved for FUO evaluation after dangerous, time-sensitive infections have been excluded, not as an initial step after travel. Another choice is wrong because empiric treatment for a different pathogen without confirming or excluding malaria first is not the recommended approach. The remaining choice is wrong because a single negative smear is insufficient to exclude malaria given its potential lethality.",
    "id": 19
  },
  {
    "chapter": 2,
    "domain": "Constitutional",
    "question": "An 84-year-old nursing home resident develops new confusion and mild tachypnea. Her temperature is 37.9°C, and her documented baseline is 36.7°C. Why should this presentation still prompt urgent evaluation for infection?",
    "options": {
      "A": "Any temperature below 38.3°C definitionally excludes infection in the elderly",
      "B": "A 1.1°C rise above baseline in the elderly can indicate serious infection",
      "C": "Confusion alone without any temperature change always indicates meningitis",
      "D": "Elderly patients require a temperature above 39.5°C to trigger evaluation"
    },
    "answer": "B",
    "explanation": "The febrile response is often blunted in elderly patients, so a rise of about 1.1°C (2°F) above an established baseline, along with new confusion or functional decline, should trigger concern for serious infection rather than waiting for a conventional fever threshold. One of the other choices is wrong because it inverts the teaching, which emphasizes that low temperatures do not exclude infection in this population. Another choice is wrong because confusion alone does not specifically indicate meningitis without other supportive findings. The remaining choice is wrong because requiring a higher threshold contradicts the lowered-threshold approach recommended for elderly patients.",
    "id": 20
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 58-year-old man reports he has lost about 12 pounds over the past 8 months without trying, though he feels well and has a normal appetite. His weight 8 months ago was documented as 180 pounds in the chart. Which threshold should prompt a more comprehensive evaluation in this patient?",
    "options": {
      "A": "Weight loss occurring only when accompanied by fever and night sweats",
      "B": "Weight loss exceeding about 15% of body weight over 6 to 12 months",
      "C": "Any weight change reported subjectively by the patient without records",
      "D": "Weight loss exceeding about 5% of body weight over 6 to 12 months"
    },
    "answer": "D",
    "explanation": "A loss of roughly 9 grams per pound calculation aside, 12 pounds from a 180-pound baseline is about 6.7%, crossing the widely used 5% over 6-12 months threshold that should shift the clinician toward comprehensive workup. One of the other choices sets the bar too high and would miss clinically significant losses like this patient's. Another choice is wrong because the chapter emphasizes objective, documented weights rather than subjective estimates. The remaining choice incorrectly ties the threshold to B symptoms, which are a separate red flag rather than the defining quantitative criterion.",
    "id": 21
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 45-year-old woman presents with fatigue, weight loss, anorexia, and new hyperpigmentation of her skin creases. Labs show hyponatremia and hyperkalemia. Which diagnosis should be urgently considered given the risk of decompensation during illness?",
    "options": {
      "A": "Hypothyroidism, because it commonly causes hyperpigmentation and electrolyte loss",
      "B": "Adrenal insufficiency, because it can precipitate life-threatening adrenal crisis",
      "C": "Major depressive disorder, because it explains anorexia and fatigue alone",
      "D": "Uncomplicated iron deficiency anemia, because it explains fatigue and skin changes"
    },
    "answer": "B",
    "explanation": "The combination of hyperpigmentation, hyponatremia, hyperkalemia, fatigue, and weight loss is classic for primary adrenal insufficiency, which the chapter flags as rare but dangerous because it can decompensate into adrenal crisis during intercurrent illness. Hypothyroidism typically causes weight gain rather than loss and does not produce this electrolyte pattern or hyperpigmentation. Depression does not explain the hyperpigmentation or the specific electrolyte derangements described. Iron deficiency anemia does not cause hyperkalemia, hyponatremia, or hyperpigmentation, making it an inadequate unifying explanation. ",
    "id": 22
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 34-year-old woman reports fatigue and weight loss despite a normal to increased appetite, along with tachycardia, tremor, and heat intolerance. Which mechanism best explains her preserved-appetite weight loss?",
    "options": {
      "A": "Obligate urinary calorie loss, as classically seen in uncontrolled diabetes",
      "B": "A hypermetabolic state, as classically seen in hyperthyroidism",
      "C": "True anorexia from chronic cytokine-mediated catabolism of malignancy",
      "D": "Reduced oral intake from abdominal pain, as seen in Crohn disease"
    },
    "answer": "B",
    "explanation": "Tachycardia, tremor, and heat intolerance with weight loss despite normal or increased appetite point to hyperthyroidism, which the chapter describes as producing weight loss through a hypermetabolic state. Diabetes also can present with preserved appetite but would typically show polyuria and hyperglycemia rather than tremor and heat intolerance. Malignancy and Crohn disease are both associated with true anorexia or reduced intake, which contradicts this patient's preserved appetite. The distinguishing clinical picture here specifically fits thyrotoxicosis rather than the other three catabolic or intake-limiting processes. ",
    "id": 23
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 70-year-old man presents with fatigue, 10-pound weight loss, drenching night sweats, and a firm, non-tender, 2-centimeter supraclavicular lymph node. Which next step is most appropriate given this examination finding?",
    "options": {
      "A": "Prompt further evaluation, often including biopsy of the node",
      "B": "Reassurance and a repeat weight check in six months",
      "C": "Empiric antibiotics followed by observation for node shrinkage",
      "D": "Deferral of further testing until a shotgun imaging protocol is scheduled"
    },
    "answer": "A",
    "explanation": "A firm, non-tender, greater-than-1-cm lymph node in a supraclavicular or non-reactive location is an explicit red flag for lymphoma or metastatic disease and warrants prompt evaluation, often including biopsy rather than observation. Reassurance and delayed rechecking would inappropriately delay diagnosis of a likely serious process. Empiric antibiotics assume a reactive infectious node, which contradicts the described firm, non-tender character. Deferring to an unfocused broad imaging protocol ignores that this specific directing clue should prompt targeted, expedited evaluation rather than a reflexive shotgun approach. ",
    "id": 24
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 62-year-old man with a 40-pack-year smoking history reports fatigue and 6% unintentional weight loss over 5 months, plus a new persistent cough. First-tier labs are unremarkable. What should guide the decision to pursue cross-sectional imaging next?",
    "options": {
      "A": "Routine reflexive whole-body imaging regardless of clinical findings",
      "B": "The specific directing clues of smoking history and persistent cough",
      "C": "The patient's own anxiety about cancer rather than clinical findings",
      "D": "A fixed protocol requiring imaging in every patient over age 60"
    },
    "answer": "B",
    "explanation": "The chapter emphasizes that malignancy-directed imaging should be pursued when there is a specific directing clue, and a significant smoking history combined with a new persistent cough are explicitly listed red flags that meaningfully raise pretest probability. A reflexive shotgun approach without directing clues is explicitly discouraged due to low yield and downstream harms. Ordering imaging based purely on patient anxiety, rather than clinical findings, is described as an ineffective way to manage concern. An age-based fixed imaging protocol is not part of the tiered, clue-driven approach described in the chapter. ",
    "id": 25
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 50-year-old woman presents with fatigue only, no weight change, normal exam, and no red flags. Which statement best reflects how isolated fatigue should be approached according to standard teaching?",
    "options": {
      "A": "It should trigger immediate whole-body cross-sectional imaging to exclude cancer",
      "B": "It rarely reflects malignancy alone and supports first-tier screening plus watchful waiting",
      "C": "It should be attributed to depression without further medical evaluation",
      "D": "It carries the same pretest probability of malignancy as combined fatigue and weight loss"
    },
    "answer": "B",
    "explanation": "Isolated fatigue without weight change has a low positive predictive value for a single unifying serious disease, so a reasonable first-tier screen followed by watchful waiting is appropriate in the absence of red flags. Immediate whole-body imaging is explicitly discouraged as a low-yield, high-harm shotgun approach without directing clues. Assuming depression without adequate medical evaluation risks missing organic disease, per the chapter's caution. Isolated fatigue is explicitly described as carrying a lower probability of serious unifying disease than the combination of fatigue with objectively confirmed weight loss. ",
    "id": 26
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "An 81-year-old woman living alone with mild dementia has lost weight over several months. Her family says she often forgets meals and struggles to prepare food. Which concept best frames this presentation before further workup?",
    "options": {
      "A": "Dementia alone fully explains weight loss, so no medical workup is warranted",
      "B": "\"Failure to thrive\" is itself a sufficient diagnosis needing no further evaluation",
      "C": "\"Failure to thrive\" is a descriptive term, not a diagnosis, requiring a cause search",
      "D": "Weight loss in dementia patients is expected aging and should not be pursued"
    },
    "answer": "C",
    "explanation": "The chapter explicitly states that \"failure to thrive\" describes a clinical state rather than constituting a diagnosis, and its use should prompt a systematic search for an underlying, potentially treatable cause such as dementia-related feeding difficulty. Treating it as a sufficient diagnosis would stop the workup prematurely. While dementia-related feeding difficulty may ultimately explain the loss, the chapter still calls for practical assessment and caregiver corroboration rather than assuming causation outright. Dismissing weight loss as normal aging is directly contradicted by the chapter's instruction to actively investigate rather than assume age-related decline. ",
    "id": 27
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 39-year-old man with new fatigue and weight loss has an unrevealing first-tier panel (CBC, CMP, TSH, HbA1c, urinalysis) and no exam red flags. According to the tiered workup approach, which test should still generally be considered next?",
    "options": {
      "A": "Bone marrow biopsy regardless of blood count findings",
      "B": "Whole-body PET-CT imaging as the default subsequent test",
      "C": "HIV testing, given its low cost and high value in this population",
      "D": "Empiric high-dose corticosteroids to assess symptomatic response"
    },
    "answer": "C",
    "explanation": "The chapter places HIV testing in the second tier for essentially all patients with an unrevealing first tier, citing its low cost and the high value and public health importance of not missing this diagnosis. Whole-body PET-CT without a directing clue exemplifies the discouraged shotgun approach. Bone marrow biopsy is invasive and reserved for suspected marrow-based disease, not a routine unrevealing-workup step. Empiric corticosteroids are not part of the diagnostic pathway and could dangerously mask or worsen an unrecognized process such as adrenal insufficiency or infection. ",
    "id": 28
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 29-year-old woman has fatigue, iron deficiency anemia, and mild weight loss but no overt diarrhea. Her history and labs otherwise point toward a malabsorptive process. Which second-tier test is most specifically indicated by this pattern?",
    "options": {
      "A": "Thyroid-stimulating hormone level to reassess thyroid status",
      "B": "Interferon-gamma release assay for tuberculosis exposure",
      "C": "Serum protein electrophoresis to evaluate for paraproteinemia",
      "D": "Tissue transglutaminase IgA with a concurrent total IgA level"
    },
    "answer": "D",
    "explanation": "The chapter specifically names tissue transglutaminase IgA with a concurrent total IgA as the celiac serology to obtain when unexplained iron deficiency anemia and possible malabsorption are present, even without overt diarrhea. An interferon-gamma release assay is directed at tuberculosis risk, not this malabsorptive picture. Protein electrophoresis targets suspected paraproteinemia or marrow disease, which is not suggested here. TSH is already part of the first-tier panel and would not be a newly indicated second-tier step for this specific presentation. ",
    "id": 29
  },
  {
    "chapter": 3,
    "domain": "Constitutional",
    "question": "A 66-year-old man has confirmed 7% weight loss over 9 months with fatigue, but a thorough history, exam, and first-tier labs reveal no directing clues. Which management strategy best reflects the chapter's recommended approach?",
    "options": {
      "A": "Immediate exhaustive imaging of the chest, abdomen, and pelvis",
      "B": "Structured interval follow-up with reassessment of weight and symptoms",
      "C": "Reassurance alone with no further evaluation or follow-up planned",
      "D": "Deferral of all care until the patient develops a specific new symptom"
    },
    "answer": "B",
    "explanation": "The chapter describes structured interval follow-up, over weeks to a few months, with reassessment of weight and symptoms as the most defensible middle path when weight loss is confirmed but no directing clue exists. Immediate exhaustive imaging exemplifies the discouraged low-yield shotgun approach without a directing clue. Reassurance alone risks missing an evolving serious process that has not yet declared itself. Waiting passively without any planned reassessment abandons the active surveillance the chapter recommends for objectively confirmed, significant weight loss. ",
    "id": 30
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 68-year-old man with diabetes and hypertension presents with two hours of isolated dyspnea and diaphoresis but no chest pain. Autonomic neuropathy is suspected given his known gastroparesis. Which best explains why ACS may still be present despite the absence of chest pain?",
    "options": {
      "A": "Autonomic neuropathy blunts ischemic pain signaling, producing atypical presentations",
      "B": "Diabetic patients cannot develop coronary atherosclerosis at any age",
      "C": "Dyspnea alone always indicates pulmonary embolism rather than ischemia",
      "D": "Gastroparesis directly causes false elevation of troponin assay results"
    },
    "answer": "A",
    "explanation": "Long-standing diabetes with autonomic neuropathy can blunt or eliminate anginal pain signaling, so MI may present as isolated dyspnea, diaphoresis, or hyperglycemia rather than classic chest pressure, warranting a lower testing threshold. One of the other choices is false because diabetics are actually at higher, not lower, atherosclerotic risk. Another choice is wrong because dyspnea is nonspecific and does not point specifically to PE over ischemia. The remaining choice is incorrect because gastroparesis has no direct effect on troponin assay accuracy.",
    "id": 31
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 54-year-old woman develops abrupt, maximal-at-onset tearing chest pain radiating to her back. Exam reveals a systolic blood pressure difference of 35 mmHg between her arms. Which diagnosis is most strongly suggested by this specific combination of findings?",
    "options": {
      "A": "Acute aortic dissection, because pulse or pressure differentials raise specificity considerably",
      "B": "Stable angina, because exertional pressure pain is relieved reliably by rest",
      "C": "Costochondritis, because pain is reproducible with direct chest wall palpation",
      "D": "Panic disorder, because symptoms mimic cardiac disease without an organic cause"
    },
    "answer": "A",
    "explanation": "Abrupt, maximal-at-onset tearing pain radiating to the back combined with an interarm systolic differential exceeding 20 mmHg is a classic, high-specificity combination for aortic dissection. Stable angina typically presents with a crescendo, exertional pattern rather than sudden tearing pain. Costochondritis would show reproducible tenderness on palpation, not an interarm pressure gradient. Panic disorder is a diagnosis of exclusion and would not produce an objective pulse differential.",
    "id": 32
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 29-year-old woman on oral contraceptives presents with pleuritic chest pain and tachycardia two weeks after a long flight. Her clinician calculates a Wells score suggesting moderate pretest probability for PE. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Reassure the patient, because pleuritic pain always indicates a benign etiology",
      "B": "Proceed directly to CT pulmonary angiography, because D-dimer is never useful",
      "C": "Apply PERC criteria only, because this population is inherently low-probability",
      "D": "Obtain a D-dimer, because a negative result has strong negative predictive value here"
    },
    "answer": "D",
    "explanation": "In low-to-moderate pretest probability patients, a D-dimer is the appropriate next step because a negative result carries sufficient negative predictive value to exclude PE without imaging. Proceeding straight to CTPA is reserved for high-probability patients, since D-dimer is genuinely useful in lower-probability groups. PERC applies specifically to patients who are already gestalt low-probability (under about 15 percent), not moderate-probability patients like this one. Pleuritic pain is a common false-reassurance trap and does not exclude PE or pericarditis.",
    "id": 33
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 45-year-old man has sudden dyspnea, unilateral absent breath sounds, tracheal deviation, distended neck veins, and hypotension. Which action is most appropriate before obtaining a confirmatory chest radiograph?",
    "options": {
      "A": "Begin therapeutic anticoagulation for presumed massive pulmonary embolism instead",
      "B": "Order a CT angiogram of the chest to confirm the diagnosis first",
      "C": "Start empiric high-dose corticosteroids for suspected severe asthma exacerbation",
      "D": "Perform immediate needle or finger thoracostomy given hemodynamic instability"
    },
    "answer": "D",
    "explanation": "This presentation is classic for tension pneumothorax with hemodynamic compromise, which requires immediate decompression rather than waiting for imaging, since delay can be fatal within minutes. CT angiography would dangerously delay treatment in an unstable patient and is not the initial step. Corticosteroids do not address the mechanical physiology of tension pneumothorax. Empiric anticoagulation is inappropriate without confirming PE and ignores the exam findings specific to pneumothorax.",
    "id": 34
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 38-year-old man develops severe chest pain immediately after forceful, repeated vomiting. Exam reveals subcutaneous emphysema in the neck and a crunching sound synchronous with his heartbeat on auscultation. Which diagnosis best fits this presentation?",
    "options": {
      "A": "Biliary colic, because gallbladder pain frequently radiates to the right chest",
      "B": "Diffuse esophageal spasm, because pain often mimics cardiac ischemia closely",
      "C": "Peptic ulcer disease, because posterior penetration can refer pain to the chest",
      "D": "Boerhaave syndrome, because Hamman's crunch reflects mediastinal air after rupture"
    },
    "answer": "D",
    "explanation": "Severe chest pain after forceful vomiting, subcutaneous emphysema, and Hamman's crunch are the classic triad pointing to esophageal rupture (Boerhaave syndrome), which requires urgent surgical recognition. Diffuse esophageal spasm can mimic cardiac pain but does not cause subcutaneous emphysema or a mediastinal crunch. Peptic ulcer disease with posterior penetration causes epigastric or back pain, not this specific triad. Biliary colic refers pain to the right upper chest or shoulder but does not produce mediastinal air or crunch.",
    "id": 35
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 50-year-old man has a HEART score placing him in the low-risk category, but his physician remains uneasy due to a strikingly strong family history of early sudden cardiac death not captured by the score. What is the most appropriate course of action?",
    "options": {
      "A": "Document the specific reason for concern and extend the workup accordingly",
      "B": "Discharge immediately, because validated scores must never be second-guessed",
      "C": "Admit every future low-risk patient regardless of individual clinical context",
      "D": "Ignore the family history, because HEART scores fully capture all risk factors"
    },
    "answer": "A",
    "explanation": "The correct approach to a validated but reassuring score alongside persistent clinical unease is selective, reasoned, and documented deviation rather than silent override or blind adherence. Discharging without addressing the specific concern ignores information the score's development cohort did not capture. Routinely admitting all future low-risk patients regardless of context erodes the purpose of using a structured tool at all. The HEART score does not capture every individual risk factor, such as unusual family history patterns.",
    "id": 36
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 24-year-old tall, thin man develops sudden unilateral pleuritic chest pain and mild dyspnea while at rest, with no trauma history. He is hemodynamically stable. Which diagnosis is most consistent with this classic demographic and presentation?",
    "options": {
      "A": "Spontaneous pneumothorax, because subpleural blebs commonly rupture in this body type",
      "B": "Acute pericarditis, because a three-component friction rub is nearly always present",
      "C": "Unstable angina, because fixed coronary stenosis is common at this young age",
      "D": "Aortic dissection, because tall stature is the dominant independent risk factor"
    },
    "answer": "A",
    "explanation": "Spontaneous pneumothorax classically occurs in young, tall, thin men due to rupture of subpleural blebs, producing sudden unilateral pleuritic pain, which fits this vignette well. Pericarditis is not defined by body habitus, and a friction rub is not described here. Unstable angina from fixed atherosclerotic stenosis is uncommon in a healthy 24-year-old without risk factors. Tall stature is a feature of connective tissue disease risk for dissection, but the vignette lacks tearing pain or dissection-specific findings, and stature alone is not the dominant risk factor.",
    "id": 37
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 33-year-old woman six days postpartum presents with acute chest pain and dyspnea. Which two diagnoses deserve specific additional consideration in this population beyond the standard chest pain differential?",
    "options": {
      "A": "Peripartum cardiomyopathy and spontaneous coronary artery dissection given pregnancy-related risk",
      "B": "Stable angina and costochondritis, because these are most common in postpartum women",
      "C": "Herpes zoster and panic disorder, because these dominate the postpartum differential",
      "D": "Tension pneumothorax and Boerhaave syndrome, because vomiting is universal postpartum"
    },
    "answer": "A",
    "explanation": "Peripartum cardiomyopathy and spontaneous coronary artery dissection are specifically elevated concerns in the peripartum period, alongside a heightened baseline risk of venous thromboembolism from pregnancy-related hypercoagulability. Stable angina and costochondritis are not specifically linked to the postpartum state. Herpes zoster and panic disorder are not disproportionately relevant to this population per the chapter's teaching. Tension pneumothorax and Boerhaave syndrome are not characteristic postpartum-specific diagnoses, and vomiting is not universal in this setting.",
    "id": 38
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 61-year-old woman with reproducible chest wall tenderness on palpation also has exertional pressure-like pain and diaphoresis. Why should reproducible tenderness not be used alone to exclude a cardiac cause here?",
    "options": {
      "A": "Chest wall tenderness is pathognomonic for underlying occult coronary artery disease",
      "B": "Reproducible tenderness can coexist with confirmed ACS in a meaningful minority of cases",
      "C": "Palpation reliably triggers detectable troponin elevation in most cardiac ischemia cases",
      "D": "All chest wall pain in women over sixty represents underlying malignancy until proven otherwise"
    },
    "answer": "B",
    "explanation": "Reproducible chest wall tenderness supports a musculoskeletal source but has been documented to coexist with confirmed ACS in a meaningful minority of patients, so it should not be used alone to exclude cardiac disease, especially with concerning associated symptoms like diaphoresis. Tenderness is not pathognomonic for coronary disease; it is simply a nonspecific supportive finding. Palpation itself has no physiologic mechanism to raise troponin levels. Malignancy is not the default assumption for chest wall tenderness in this age group per standard teaching.",
    "id": 39
  },
  {
    "chapter": 4,
    "domain": "Cardiovascular",
    "question": "A 70-year-old man presents with substernal chest pain and mild ST changes suggestive of ischemia, but also reports pain radiating to the back. Before giving thrombolytics for presumed ACS, what should the clinician actively do first?",
    "options": {
      "A": "Delay all treatment indefinitely until a formal cardiology consultation can be arranged",
      "B": "Proceed directly with thrombolytics because ECG changes always exclude aortic dissection",
      "C": "Search for dissection-specific features because thrombolytics are catastrophic if given inappropriately",
      "D": "Give both thrombolytics and full anticoagulation simultaneously to cover both diagnoses"
    },
    "answer": "C",
    "explanation": "Because dissection can produce ECG changes and even troponin elevation when it compromises a coronary ostium, and thrombolytics or anticoagulation are catastrophic if given to an unrecognized dissection, clinicians should actively search for dissection-specific features like pulse differentials or mediastinal widening first. ECG changes do not exclude dissection, since dissection itself can cause secondary ischemic changes. Indefinite delay ignores that ACS treatment is time-sensitive once dissection is reasonably excluded. Giving both therapies simultaneously would be dangerous if dissection is actually present, causing hemorrhage into the false lumen.",
    "id": 40
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 34-year-old woman reports occasional single skipped beats over the past year, described as a pause followed by a strong thump. She has no structural heart disease and is asymptomatic between episodes. A 24-hour Holter shows PVCs at 3% of total beats with a structurally normal heart on echo. Which management approach is most appropriate?",
    "options": {
      "A": "Reassure the patient and avoid further escalating cardiac testing",
      "B": "Refer immediately for electrophysiology study and ablation",
      "C": "Obtain an implantable loop recorder for definitive rhythm capture",
      "D": "Start empiric antiarrhythmic therapy to suppress the ectopy"
    },
    "answer": "A",
    "explanation": "Low-burden PVCs (well below the 10-15% threshold associated with cardiomyopathy) in a structurally normal heart with no red flags are typically benign, and further escalating workup adds cost and anxiety without changing management. EP study/ablation (B) is reserved for high-burden PVCs causing cardiomyopathy or refractory symptoms, not this scenario. A loop recorder (C) is for infrequent but concerning symptoms with syncope risk, not confirmed benign low-burden ectopy. Empiric antiarrhythmics (D) are not indicated for asymptomatic low-burden PVCs without cardiomyopathy.",
    "id": 41
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 58-year-old man with a prior anterior myocardial infarction and an ejection fraction of 30% reports new palpitations described as a rapid, regular pounding lasting several minutes. He denies syncope. Which statement best reflects the appropriate index of suspicion?",
    "options": {
      "A": "Anxiety should be presumed first because his exam and vitals are normal now",
      "B": "Ventricular tachycardia should be presumed until proven otherwise given his substrate",
      "C": "SVT is most likely because the episode was abrupt and regular",
      "D": "No urgent workup is needed since he did not have syncope"
    },
    "answer": "B",
    "explanation": "In a patient with structural heart disease and reduced ejection fraction, scar-related reentrant VT is the presumed cause of palpitations until excluded, regardless of symptom description or absence of syncope. Anxiety (A) is a diagnosis of exclusion and inappropriate as a first presumption in this high-risk substrate. SVT (C) is possible but the presence of prior infarction and low EF specifically raises VT concern above baseline. Deferring urgent workup (D) is incorrect because structural heart disease alone, not just syncope, lowers the threshold for urgent evaluation.",
    "id": 42
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 22-year-old competitive soccer player reports palpitations during sprints that feel disproportionate to his effort, accompanied by mild chest tightness. His uncle died suddenly at age 28. Which underlying condition should be prioritized in the evaluation?",
    "options": {
      "A": "Hypertrophic cardiomyopathy, because it can cause exertional sudden death in athletes",
      "B": "Iron deficiency anemia, because it is the most common cause overall",
      "C": "Panic disorder, because young athletes commonly somaticize competitive stress",
      "D": "Benign PACs, because ectopy is nearly universal on prolonged monitoring"
    },
    "answer": "A",
    "explanation": "Exertional palpitations disproportionate to effort, chest tightness, and a family history of young sudden death together point toward HCM, a leading cause of sudden cardiac death in young athletes, and warrant structural evaluation before reassurance. Panic disorder (A) is a diagnosis of exclusion and inappropriate given the red flags present. Anemia (B) does not explain the exertional disproportion or family history. Benign PACs (D) do not account for the concerning family history or exertional chest tightness.",
    "id": 43
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 45-year-old woman describes palpitations that begin and end abruptly within seconds, sometimes terminated by bearing down or coughing. She also notes a pounding sensation in her neck during episodes. Which mechanism best explains this presentation?",
    "options": {
      "A": "Sinus tachycardia gradually accelerating in response to anxiety",
      "B": "Reentrant supraventricular tachycardia with cannon A waves from AV dissociation",
      "C": "Physiologic tachycardia from volume depletion and dehydration",
      "D": "Ectopic beats producing an isolated compensatory pause sensation"
    },
    "answer": "B",
    "explanation": "Abrupt onset and offset, termination with vagal maneuvers, and neck pounding from cannon A waves are classic for reentrant SVT such as AVNRT. Sinus tachycardia (B) typically has a gradual crescendo-decrescendo pattern rather than abrupt on/off. Volume depletion (C) produces gradual physiologic tachycardia, not sudden reentrant episodes. Isolated ectopy (D) causes a single skipped-beat sensation, not sustained abrupt-onset racing with neck pounding.",
    "id": 44
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 61-year-old man reports palpitations that feel erratic and disorganized rather than a clean fast rhythm. His pulse is irregularly irregular on exam. Which arrhythmia is most consistent with this description and exam finding?",
    "options": {
      "A": "AVNRT, because it is reentrant and starts and stops abruptly",
      "B": "Atrial flutter with fixed 2:1 conduction, because it produces a regular fast rate",
      "C": "Atrial fibrillation, because it classically produces an irregularly irregular rhythm",
      "D": "Sinus tachycardia, because it reflects an underlying physiologic stimulus"
    },
    "answer": "C",
    "explanation": "An erratic, disorganized pounding sensation with an irregularly irregular pulse is characteristic of atrial fibrillation, distinguishing it from other tachyarrhythmias. Atrial flutter with fixed conduction (B) produces a regular, not irregular, tachycardia near 150 bpm. AVNRT (C) is typically a regular reentrant tachycardia, not irregularly irregular. Sinus tachycardia (D) is regular and gradual in onset, inconsistent with the described erratic pulse.",
    "id": 45
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 27-year-old woman with type 1 diabetes on insulin reports episodes of palpitations, tremulousness, and sweating that resolve within minutes of eating. Which mechanism best explains her symptoms?",
    "options": {
      "A": "Catecholamine surge as a counter-regulatory response to hypoglycemia",
      "B": "Pheochromocytoma causing paroxysmal catecholamine release and hypertension",
      "C": "New atrial fibrillation triggered by an underlying thyroid disorder",
      "D": "Panic disorder presenting with autonomic hyperarousal symptoms"
    },
    "answer": "A",
    "explanation": "In an insulin-treated diabetic, palpitations with tremulousness and sweating that resolve promptly with glucose intake is a classic bedside clue for hypoglycemia-induced catecholamine surge. Pheochromocytoma (B) is rare and would not resolve specifically with eating/glucose correction. New atrial fibrillation from thyroid disease (C) would not resolve within minutes of eating. Panic disorder (D) does not typically resolve so reliably and specifically with glucose correction.",
    "id": 46
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 30-year-old man presents after a weekend of heavy alcohol intake with new palpitations. ECG shows atrial fibrillation with a controlled ventricular rate and he is hemodynamically stable. Which concept from the chapter best describes this presentation?",
    "options": {
      "A": "Holiday heart phenomenon, because binge alcohol intake can precipitate atrial fibrillation",
      "B": "Wolff-Parkinson-White syndrome, because alcohol unmasks an accessory pathway",
      "C": "Catecholaminergic polymorphic ventricular tachycardia triggered by alcohol withdrawal",
      "D": "Peripartum cardiomyopathy presenting incidentally with atrial fibrillation"
    },
    "answer": "A",
    "explanation": "New atrial fibrillation following a binge-drinking episode is the well-described holiday heart phenomenon. WPW (B) is a pre-excitation syndrome unrelated to alcohol binges. CPVT (C) is an inherited, exercise/emotion-triggered polymorphic VT syndrome, not an alcohol-related presentation. Peripartum cardiomyopathy (D) is specific to the peripartum period and does not apply to this male patient.",
    "id": 47
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 40-year-old woman has palpitations occurring roughly once every two to three months, lasting a few minutes each time, with no red-flag features. A resting ECG is normal. Which monitoring strategy best matches her symptom frequency?",
    "options": {
      "A": "An extended patch or event monitor worn for 7 to 14 days",
      "B": "A 24- to 48-hour Holter monitor for continuous high-fidelity recording",
      "C": "An implantable loop recorder capable of monitoring for several years",
      "D": "No monitoring, because her resting ECG was already normal"
    },
    "answer": "A",
    "explanation": "Monitoring choice should match symptom frequency; episodes every few weeks to months are best captured by an extended patch/event monitor over 7-14 days rather than a brief Holter. A 24-48 hour Holter (A) is suited to daily or near-daily symptoms and would likely miss her infrequent episodes. An implantable loop recorder (C) is reserved for infrequent but concerning symptoms, particularly with syncope, not routinely for this presentation. Skipping monitoring (D) is inappropriate since a normal resting ECG does not exclude a paroxysmal arrhythmia.",
    "id": 48
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 29-year-old pregnant woman at 32 weeks gestation reports feeling her heart racing along with new dyspnea, orthopnea, and bilateral leg swelling. Which consideration should most raise the threshold for obtaining an echocardiogram in this patient?",
    "options": {
      "A": "Normal pregnancy physiology, because increased cardiac output explains all her symptoms",
      "B": "Holiday heart phenomenon, because volume expansion mimics alcohol-induced atrial fibrillation",
      "C": "Panic disorder, because pregnancy commonly heightens anxiety symptoms",
      "D": "Peripartum cardiomyopathy, because heart failure symptoms overlap with gestational palpitations"
    },
    "answer": "D",
    "explanation": "Palpitations accompanied by heart failure symptoms (dyspnea, orthopnea, edema) late in pregnancy should raise concern for peripartum cardiomyopathy, warranting a lower threshold for echocardiography rather than attribution to normal gestational physiology alone. One of the other choices ignores that dyspnea, orthopnea, and edema are not expected in uncomplicated pregnancy-related palpitations. Panic disorder (C) does not explain orthopnea and edema. Holiday heart (D) is unrelated to pregnancy physiology and requires an alcohol trigger, which is absent here.",
    "id": 49
  },
  {
    "chapter": 5,
    "domain": "Cardiovascular",
    "question": "A 50-year-old man with known nonischemic cardiomyopathy and an ejection fraction of 35% develops palpitations followed by a brief loss of consciousness while gardening. Which management step is most appropriate?",
    "options": {
      "A": "Pursue urgent evaluation with same-day ECG and inpatient telemetry monitoring",
      "B": "Reassure him that vasovagal syncope is likely given the gardening context",
      "C": "Arrange an outpatient 14-day patch monitor for the following week",
      "D": "Start an SSRI for presumed anxiety-related palpitations and syncope"
    },
    "answer": "A",
    "explanation": "Palpitations with syncope in a patient with structural heart disease and reduced ejection fraction is the highest-priority red-flag combination, mandating urgent same-day evaluation and inpatient monitoring rather than deferred outpatient testing. An outpatient patch monitor scheduled for later (A) inappropriately delays evaluation of a potentially life-threatening arrhythmia. Reassurance attributing this to vasovagal syncope (B) ignores his high-risk cardiac substrate. Starting an SSRI (D) reflects premature anchoring on anxiety despite clear red-flag features.",
    "id": 50
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 68-year-old man loses consciousness while jogging, with no clear prodrome, and recovers within a minute. Exam reveals a harsh crescendo-decrescendo systolic murmur radiating to the carotids. Which mechanism most likely explains his syncope?",
    "options": {
      "A": "Situational reflex triggered by Valsalva during forceful straining",
      "B": "Vasovagal reflex triggered by pain and emotional stress response",
      "C": "Orthostatic hypotension from standing after prolonged recumbency",
      "D": "Fixed outflow obstruction prevents cardiac output from rising during exertion"
    },
    "answer": "D",
    "explanation": "The exertional trigger plus a harsh carotid-radiating systolic murmur points to aortic stenosis, where a fixed stenotic valve cannot increase output to match exercise-induced peripheral vasodilation, causing exertional syncope. Vasovagal syncope typically has a gradual autonomic prodrome and is not specifically exertional. Orthostatic hypotension relates to positional change, not exertion. Situational syncope is tied to cough, micturition, or defecation, not jogging.",
    "id": 51
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 45-year-old woman has a syncopal episode while lying in bed at night. She denies chest pain, dyspnea, or prior cardiac history, and her ECG in the emergency department is unremarkable. How should this presentation be approached?",
    "options": {
      "A": "Reassured and discharged since supine syncope is usually vasovagal",
      "B": "Treated as arrhythmic in origin until proven otherwise with monitoring",
      "C": "Diagnosed with orthostatic hypotension because of recumbent positioning",
      "D": "Referred for tilt-table testing as the definitive next diagnostic step"
    },
    "answer": "B",
    "explanation": "Syncope while supine cannot be explained by orthostatic or vasovagal mechanisms, both of which depend on gravitational pooling or standing, so it should be treated as arrhythmic until proven otherwise and prompts urgent rhythm evaluation. Reassurance and discharge would miss a potentially dangerous arrhythmic substrate. Orthostatic hypotension requires a positional trigger, which is absent here. Tilt-table testing is a third-tier, supportive test, not the appropriate immediate next step.",
    "id": 52
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 22-year-old college athlete collapses suddenly during a basketball game with no warning symptoms. His family history includes a brother who died suddenly at age 19. Which condition is most strongly suggested by this presentation?",
    "options": {
      "A": "Hypertrophic cardiomyopathy causing dynamic outflow obstruction during exertion",
      "B": "Vasovagal syncope from emotional stress during competitive play",
      "C": "Situational syncope triggered by exertional coughing during the game",
      "D": "Carotid sinus hypersensitivity from a tight collar during exercise"
    },
    "answer": "A",
    "explanation": "Sudden collapse during exertion in a young athlete with a family history of sudden death strongly suggests hypertrophic cardiomyopathy, a leading cause of sudden cardiac death in young athletes via dynamic left ventricular outflow tract obstruction or arrhythmia. Vasovagal syncope typically has a recognizable autonomic prodrome and lacks this red-flag family history. Situational and carotid sinus syncope are triggered by specific mechanical acts, not athletic exertion, and do not fit the sudden death family history.",
    "id": 53
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 30-year-old woman has recurrent episodes of unresponsiveness lasting 10-15 minutes, with normal blood pressure and heart rate documented during an episode, and no injury despite appearing to collapse. She has a history of anxiety disorder. What is the most likely diagnosis?",
    "options": {
      "A": "Psychogenic pseudosyncope presenting as a functional non-epileptic attack",
      "B": "Vasovagal syncope with an atypically prolonged recovery period",
      "C": "Complex partial seizure with prolonged post-ictal confusional state",
      "D": "Cardiac arrhythmic syncope with an intermittently undetected rhythm"
    },
    "answer": "A",
    "explanation": "Prolonged episodes with normal hemodynamics throughout, absence of injury from an uncontrolled fall, and a psychiatric history are characteristic of psychogenic pseudosyncope. True vasovagal syncope is brief, seconds to at most a couple of minutes, not 10-15 minutes. Seizure typically involves convulsive activity and post-ictal confusion, not normal vital signs throughout. Arrhythmic syncope is typically brief and would show hemodynamic instability, not sustained normal vitals.",
    "id": 54
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 75-year-old man rises to urinate at 2 a.m. and briefly loses consciousness, recovering quickly once he falls to the floor. He has no cardiac history. What is the most likely mechanism of his syncope?",
    "options": {
      "A": "Dynamic left ventricular outflow tract obstruction worsened by dehydration",
      "B": "High-grade atrioventricular block causing inadequate ventricular rate",
      "C": "Vasodilation from bladder emptying superimposed on orthostatic stress",
      "D": "Acute right ventricular strain from a large pulmonary embolus"
    },
    "answer": "C",
    "explanation": "This is classic micturition syncope, a situational reflex syncope in older men where nocturnal bladder emptying triggers vasodilation superimposed on the orthostatic stress of rising from bed. High-grade AV block would typically lack this specific situational trigger and recognizable pattern. Outflow tract obstruction from hypertrophic cardiomyopathy is exertion-related, not tied to micturition. Pulmonary embolism would more likely present with dyspnea or chest pain preceding syncope, not a nocturnal voiding trigger.",
    "id": 55
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 55-year-old woman presents after a syncopal episode. History reveals a gradual onset over about a minute with warmth, nausea, and diaphoresis before losing consciousness while standing in a warm room, followed by rapid full recovery when laid supine. Which feature most strongly supports vasovagal syncope over an arrhythmic cause?",
    "options": {
      "A": "The gradually evolving autonomic prodrome preceding loss of consciousness",
      "B": "The absence of any documented abnormality on her electrocardiogram",
      "C": "Her age and sex being typical for reflex-mediated syncope episodes",
      "D": "The rapid return to normal mentation immediately after the episode"
    },
    "answer": "A",
    "explanation": "A classic prodrome of warmth, nausea, and diaphoresis evolving over seconds to a couple of minutes strongly favors vasovagal syncope, reflecting the gradually escalating autonomic reflex, whereas arrhythmic syncope classically lacks a prodrome or has only a very brief one. A normal ECG lowers pretest probability of cardiac cause but does not itself favor vasovagal syncope specifically. Age and sex are not chapter-emphasized discriminators. Rapid recovery is consistent with true syncope generally, not specific to the vasovagal mechanism alone.",
    "id": 56
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 60-year-old man has a witnessed syncopal event with sustained rhythmic tonic-clonic movements lasting about 90 seconds, urinary incontinence, and 20 minutes of post-event confusion before returning to baseline. Which diagnosis should be prioritized over vasovagal syncope?",
    "options": {
      "A": "Seizure, given the sustained convulsive activity and prolonged post-ictal state",
      "B": "Convulsive syncope, since brief jerking can occur during cerebral hypoperfusion",
      "C": "Situational syncope triggered by an unwitnessed coughing episode beforehand",
      "D": "Orthostatic syncope from unrecognized volume depletion prior to standing"
    },
    "answer": "A",
    "explanation": "Sustained rhythmic tonic-clonic activity lasting tens of seconds to minutes, with incontinence and a genuine prolonged post-ictal period, is specific for seizure rather than syncope. Convulsive syncope involves only brief myoclonic jerks or a few seconds of stiffening, not sustained tonic-clonic activity with prolonged confusion. Situational and orthostatic syncope do not typically produce sustained convulsive movements or prolonged post-ictal confusion.",
    "id": 57
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "A 50-year-old man has a single unwitnessed syncopal episode with a normal ECG, no murmur, no exertional or supine trigger, and no chest pain or dyspnea. He is not a commercial driver. What is the most appropriate next step?",
    "options": {
      "A": "Implantable loop recorder placement given the unwitnessed nature of the event",
      "B": "Immediate echocardiography and ambulatory rhythm monitoring before discharge",
      "C": "Reassurance, counseling on triggers and hydration, with routine follow-up",
      "D": "Urgent electrophysiology study to exclude an occult inducible arrhythmia"
    },
    "answer": "C",
    "explanation": "A single unwitnessed episode with a normal ECG and no red flags carries a low pretest probability of dangerous cardiac cause, so further workup is generally unwarranted and the patient can be reassured and discharged with routine follow-up. Echocardiography and monitoring are reserved for cases with red flags or diagnostic uncertainty, not applied reflexively. Implantable loop recorders and electrophysiology studies are third-tier tests reserved for recurrent, unexplained, high-suspicion cases, not a first single low-risk event.",
    "id": 58
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "An 80-year-old woman on a diuretic and an alpha-blocker has recurrent syncope. She has diabetes with known peripheral neuropathy. Which feature would best explain why her orthostatic hypotension is more resistant to simple volume repletion than typical hypovolemic orthostasis?",
    "options": {
      "A": "Reduced thirst sensation leading to chronic mild intravascular volume depletion",
      "B": "Underlying autonomic neuropathy impairing the compensatory sympathetic reflex arc",
      "C": "Medication-induced vasodilation from her antihypertensive drug regimen",
      "D": "Age-related decline in baroreflex sensitivity affecting heart rate response"
    },
    "answer": "B",
    "explanation": "Diabetic autonomic neuropathy produces orthostatic hypotension through a structural or functional defect in the sympathetic reflex arc itself, making it more insidious and more resistant to volume repletion than simple hypovolemic orthostasis. Reduced thirst and medication effects contribute to volume or vasodilatory causes but are more responsive to correction than a true reflex-arc defect. Age-related baroreflex blunting is a contributing factor in elderly syncope generally but is not the specific mechanism described as resistant to volume repletion in this chapter's discussion of autonomic failure.",
    "id": 59
  },
  {
    "chapter": 6,
    "domain": "Cardiovascular",
    "question": "In the emergency department, a syncope patient is found to have a history of congestive heart failure, a hematocrit of 27%, an abnormal ECG, and a triage systolic blood pressure of 85 mmHg. Which validated tool uses exactly this combination of criteria to flag high risk?",
    "options": {
      "A": "The Canadian Syncope Risk Score, incorporating troponin and QRS duration",
      "B": "The San Francisco Syncope Rule, using these five specific clinical criteria",
      "C": "The CHA2DS2-VASc score, used primarily for atrial fibrillation stroke risk",
      "D": "The HEART score, designed for chest pain risk stratification in the emergency department"
    },
    "answer": "B",
    "explanation": "The San Francisco Syncope Rule flags high risk based on congestive heart failure history, hematocrit below 30%, abnormal ECG, dyspnea, or systolic blood pressure below 90 mmHg, matching this patient's findings exactly. The Canadian Syncope Risk Score uses a broader variable set including troponin and QRS metrics, not this specific five-item combination. CHA2DS2-VASc and the HEART score are unrelated tools used for stroke risk in atrial fibrillation and chest pain risk stratification, respectively, not syncope disposition.",
    "id": 60
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 68-year-old man with ischemic cardiomyopathy reports bilateral leg swelling that worsens through the day and improves overnight. Exam shows elevated JVP, an S3 gallop, and bibasilar crackles. Which mechanism best explains this edema?",
    "options": {
      "A": "Lymphatic channel obstruction impairs interstitial protein clearance from tissue",
      "B": "Reduced hepatic albumin synthesis lowers plasma oncotic pressure diffusely",
      "C": "Elevated right-sided filling pressures raise capillary hydrostatic pressure in the legs",
      "D": "Dermal glycosaminoglycan deposition thickens skin independent of fluid status"
    },
    "answer": "C",
    "explanation": "Heart failure causes edema when elevated right-sided filling pressures are transmitted backward, raising capillary hydrostatic pressure above oncotic pressure and forcing fluid into the interstitium, consistent with the JVP elevation, S3, and crackles described. One of the other choices describes the mechanism of cirrhosis or nephrotic syndrome, not heart failure, and would not typically show elevated JVP. Another choice describes lymphedema, which produces non-pitting swelling rather than the dependent pitting pattern here. The remaining choice describes myxedema from hypothyroidism, which is a non-pitting doughy edema unrelated to volume status.",
    "id": 61
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 45-year-old woman develops acute swelling, warmth, and pain in her left calf three days after a long transatlantic flight. There is no alternative diagnosis as likely as DVT. Using the Wells' criteria, she is stratified as low probability. What is the most appropriate next step?",
    "options": {
      "A": "Proceed directly to compression ultrasonography without any D-dimer testing",
      "B": "Order a high-sensitivity D-dimer assay before deciding on imaging",
      "C": "Start empiric therapeutic anticoagulation while awaiting further outpatient evaluation",
      "D": "Reassure the patient and arrange follow-up only if symptoms worsen"
    },
    "answer": "B",
    "explanation": "In patients stratified as low pretest probability by Wells' criteria, a high-sensitivity D-dimer is the appropriate next step, since a negative result has sufficient negative predictive value to exclude DVT without imaging. One of the other choices is the correct pathway only for moderate or high probability patients, not low probability. Another choice is unwarranted before any objective testing given the low pretest probability. The remaining choice ignores real, if low, pretest probability and risk factors from recent air travel. ",
    "id": 62
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 58-year-old man with cirrhosis presents with bilateral leg edema, ascites, spider angiomata, and palmar erythema. Serum albumin is 2.1 g/dL. Which mechanism most directly explains the peripheral edema in this scenario?",
    "options": {
      "A": "Retrograde venous flow from valvular incompetence sustains venous hypertension",
      "B": "Elevated right atrial pressure transmits backward into systemic venous circulation",
      "C": "Reduced plasma oncotic pressure allows fluid to shift into interstitial tissue",
      "D": "Lymphatic obstruction prevents clearance of protein-rich fluid from tissue"
    },
    "answer": "C",
    "explanation": "Cirrhosis causes edema through reduced hepatic albumin synthesis and secondary hyperaldosteronism, and once albumin falls below roughly 2.5 g/dL, oncotic pressure can no longer counterbalance hydrostatic pressure, allowing fluid to shift into tissue. One of the other choices describes the cardiac mechanism, which is not the primary driver here despite some contribution from effective arterial underfilling. Another choice describes chronic venous insufficiency, unrelated to this patient's hepatic stigmata. The remaining choice describes lymphedema, which does not explain ascites or hypoalbuminemia.",
    "id": 63
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 72-year-old woman has chronic, non-pitting swelling of both feet that involves the toes and dorsum, with skin at the base of the second toe that cannot be pinched into a fold. Elevation does not improve the swelling. Which diagnosis best fits this presentation?",
    "options": {
      "A": "Nephrotic syndrome from hypoalbuminemia and heavy proteinuria",
      "B": "Decompensated heart failure with elevated right-sided filling pressures",
      "C": "Lymphedema demonstrated by a positive Stemmer sign on examination",
      "D": "Acute deep vein thrombosis with venous outflow obstruction"
    },
    "answer": "C",
    "explanation": "A positive Stemmer sign, involvement of the toes and dorsum of the foot, non-pitting character, and lack of improvement with elevation are classic for lymphedema, since the swelling is protein-rich lymph rather than simple hydrostatic fluid. Heart failure and nephrotic syndrome typically produce pitting edema that improves with elevation or recumbency, unlike this case. DVT presents acutely and unilaterally with pain and warmth, not chronic bilateral non-pitting swelling.",
    "id": 64
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 34-year-old man taking amlodipine for hypertension develops bilateral ankle swelling. A trial of furosemide produces only minimal improvement. Which mechanism best explains the limited response to diuretic therapy?",
    "options": {
      "A": "Secondary hyperaldosteronism drives persistent renal sodium and water retention",
      "B": "Reduced serum albumin lowers oncotic pressure throughout the vascular compartment",
      "C": "Arteriolar dilation raises capillary pressure without increasing total intravascular volume",
      "D": "Elevated central venous pressure overwhelms renal capacity for sodium excretion"
    },
    "answer": "C",
    "explanation": "Dihydropyridine calcium channel blockers preferentially dilate precapillary arterioles without a comparable effect on venules, raising intracapillary hydrostatic pressure through local redistribution rather than true volume expansion, so diuretics address the wrong problem. One of the other choices describes a hypoalbuminemic mechanism unrelated to calcium channel blocker physiology. Another choice describes cirrhosis-related fluid retention, which would typically respond to diuretics. The remaining choice describes cardiac volume overload, which is also diuretic-responsive, unlike this drug-induced edema.",
    "id": 65
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 60-year-old woman presents with acute unilateral calf swelling, pain, and a crescent-shaped area of ecchymosis at the malleoli. Compression ultrasound of the deep veins is negative. Which diagnosis is most consistent with this presentation?",
    "options": {
      "A": "Chronic venous insufficiency with longstanding valvular incompetence",
      "B": "Acute deep vein thrombosis involving the popliteal venous segment",
      "C": "Cellulitis causing local inflammatory increases in capillary permeability",
      "D": "Ruptured Baker's cyst with fluid tracking distally into the calf"
    },
    "answer": "D",
    "explanation": "The crescent sign, a crescent-shaped ecchymosis at the malleoli, is a classic finding of a ruptured Baker's cyst when synovial fluid tracks distally, and a negative ultrasound argues against DVT. DVT was excluded by the negative compression ultrasound, which remains the definitive test. Cellulitis typically presents with erythema and systemic signs of infection rather than a crescent ecchymosis. Chronic venous insufficiency is a gradual, longstanding process rather than an acute event with ecchymosis.",
    "id": 66
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 29-year-old woman at 32 weeks gestation has new bilateral leg swelling, blood pressure of 152/98 mmHg, and 2+ proteinuria on urinalysis. Which feature is most important in distinguishing this presentation from physiologic edema of pregnancy?",
    "options": {
      "A": "Mild improvement of the swelling after rest and leg elevation at night",
      "B": "Symmetric bilateral swelling that worsens with prolonged standing during the day",
      "C": "Gradual onset of swelling occurring during the third trimester of pregnancy",
      "D": "New hypertension with proteinuria indicating a possible diagnosis of preeclampsia"
    },
    "answer": "D",
    "explanation": "Preeclampsia is defined by new-onset hypertension after 20 weeks gestation together with proteinuria or other end-organ involvement, not by edema itself, so the hypertension and proteinuria here are the key distinguishing features requiring urgent evaluation. The other choices all describe features of benign physiologic edema of pregnancy, which does not include hypertension or proteinuria. Edema alone is neither sensitive nor specific for preeclampsia and has been removed from core diagnostic criteria.",
    "id": 67
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 50-year-old man develops nephrotic-range proteinuria, anasarca, and a serum albumin of 1.8 g/dL. Beyond the edema itself, which complication should clinicians specifically monitor for in this setting?",
    "options": {
      "A": "Compartment syndrome from tense swelling following recent limb trauma",
      "B": "Acute pulmonary edema from rapidly rising right-sided filling pressures",
      "C": "Thromboembolism from urinary loss of antithrombin III and related proteins",
      "D": "Cellulitis mimicking thrombosis due to overlapping inflammatory findings"
    },
    "answer": "C",
    "explanation": "Nephrotic syndrome causes urinary loss of antithrombin III and other coagulation regulatory proteins, increasing risk of thromboembolic complications including renal vein thrombosis, making this the specific complication to monitor. One of the other choices describes a cardiac decompensation pattern unrelated to the proteinuria mechanism described. Another choice requires a traumatic or reperfusion history that is not present in this vignette. The remaining choice describes an unrelated diagnostic trap between cellulitis and DVT, not a nephrotic-specific complication.",
    "id": 68
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 55-year-old man presents with a unilateral, tender, erythematous, warm, swollen calf with fever and leukocytosis. Because DVT cannot be reliably excluded on clinical grounds alone, which management approach best reflects the chapter's teaching on this overlap?",
    "options": {
      "A": "Rely on a positive Homans' sign to confirm thrombosis before treating infection",
      "B": "Withhold all treatment until compression ultrasonography definitively excludes DVT",
      "C": "Begin empiric antibiotics for cellulitis while arranging ultrasound in parallel",
      "D": "Treat only for cellulitis since fever and leukocytosis exclude venous thrombosis"
    },
    "answer": "C",
    "explanation": "Because cellulitis and DVT overlap substantially and clinical gestalt alone is unreliable, it is reasonable to treat empirically for the more clinically apparent condition while pursuing confirmatory testing for the other in parallel rather than sequentially. One of the other choices risks delaying treatment of a likely infection while awaiting testing, which is not the recommended parallel approach. Another choice relies on Homans' sign, which is explicitly de-emphasized due to poor sensitivity and specificity. The remaining choice incorrectly assumes fever and leukocytosis rule out DVT, which they do not.",
    "id": 69
  },
  {
    "chapter": 7,
    "domain": "Cardiovascular",
    "question": "A 40-year-old woman has bilateral pitting leg edema and reports increasingly frothy, bubbly urine over several weeks, without dyspnea, orthopnea, or a history of liver disease. Which initial test best targets the most likely underlying cause suggested by this history?",
    "options": {
      "A": "Urine protein-to-creatinine ratio on a spot urine sample",
      "B": "Transthoracic echocardiogram to assess ventricular function",
      "C": "Serum TSH level to evaluate for underlying hypothyroidism",
      "D": "Liver function tests to evaluate for a cholestatic pattern"
    },
    "answer": "A",
    "explanation": "Foamy or frothy urine is a specific clue to heavy proteinuria, so a spot urine protein-to-creatinine ratio is the appropriate next step, as it correlates well with a 24-hour collection and can efficiently confirm nephrotic-range protein loss. Echocardiography would follow an elevated natriuretic peptide when heart failure is suspected, which is not suggested here. TSH is indicated when edema is non-pitting with hypothyroid symptoms, neither of which is described. Liver function tests would be pursued if cirrhosis were suspected, but no hepatic stigmata are present.",
    "id": 70
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 58-year-old man is found to have a blood pressure of 200/125 mmHg during a routine physical exam. He has no headache, chest pain, dyspnea, or visual changes, and his cardiopulmonary and neurologic exams are normal. What is the most appropriate next step?",
    "options": {
      "A": "Admit for intravenous antihypertensive therapy to rapidly lower blood pressure",
      "B": "Start plasma metanephrines because pheochromocytoma is likely",
      "C": "Order emergent CT angiography of the chest for dissection",
      "D": "Repeat the blood pressure after rest with a correctly sized cuff"
    },
    "answer": "D",
    "explanation": "Asymptomatic severe hypertension without target-organ damage should first prompt verification of the reading with correct technique, since measurement error is common and easily correctable. One of the other choices is wrong because rapid IV lowering in an asymptomatic patient risks cerebral or coronary hypoperfusion with no proven benefit. Another choice is unwarranted because there is no chest or back pain suggesting dissection. The remaining choice is not indicated because there are no paroxysmal symptoms suggesting pheochromocytoma.",
    "id": 71
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 45-year-old woman presents with sudden tearing chest pain radiating to her back and a blood pressure of 210/130 mmHg. Which category best describes this presentation?",
    "options": {
      "A": "Hypertensive urgency because the pain is likely musculoskeletal in origin",
      "B": "Asymptomatic severe hypertension because there is no neurologic deficit",
      "C": "Hypertensive emergency because acute target-organ injury is suspected",
      "D": "White-coat effect because anxiety commonly elevates office readings"
    },
    "answer": "C",
    "explanation": "Chest or back pain with severe hypertension raises concern for aortic dissection or acute coronary syndrome, both representing acute target-organ injury that defines a hypertensive emergency. One of the other choices is wrong because tearing pain with severe hypertension should never be assumed musculoskeletal without evaluation. Another choice is incorrect since target-organ damage is not limited to neurologic findings. The remaining choice is implausible given the acute, severe symptom pattern rather than an isolated office reading.",
    "id": 72
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 33-year-old woman with resistant hypertension on three agents has a normal serum potassium of 4.0 mEq/L. Which statement about her evaluation is most accurate?",
    "options": {
      "A": "An aldosterone-to-renin ratio should still be checked given resistant hypertension",
      "B": "Primary aldosteronism is excluded because her serum potassium is normal",
      "C": "Cushing syndrome screening should replace aldosterone testing entirely",
      "D": "No further secondary workup is needed since she is not hypokalemic"
    },
    "answer": "A",
    "explanation": "Many patients with primary aldosteronism are normokalemic, so resistant hypertension alone justifies checking an aldosterone-to-renin ratio regardless of potassium level. One of the other choices is wrong because normal potassium does not exclude the diagnosis. Another choice is incorrect since there is no described phenotype suggesting Cushing syndrome, making it inappropriate to substitute. The remaining choice fails to recognize resistant hypertension itself as an indication for targeted secondary screening.",
    "id": 73
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 62-year-old man with a 20-year history of hypertension presents with a blood pressure of 195/118 mmHg and no symptoms. The emergency physician considers giving intravenous labetalol to quickly normalize his pressure. What is the main risk of this approach?",
    "options": {
      "A": "Rebound hypertension from unopposed sympathetic activity after clonidine withdrawal",
      "B": "Cerebral or coronary hypoperfusion from dropping pressure below the adapted autoregulatory range",
      "C": "Precipitation of eclampsia due to unrecognized pregnancy status",
      "D": "Development of a new abdominal bruit suggesting renal artery stenosis"
    },
    "answer": "B",
    "explanation": "In chronically hypertensive patients, vasculature autoregulates at a higher set point, so rapid pharmacologic lowering can drop perfusion pressure below what adapted vessels require, causing ischemic stroke or myocardial ischemia. One of the other choices is irrelevant since there is no mention of clonidine discontinuation here. Another choice does not apply to this male patient. The remaining choice describes an unrelated incidental finding, not a consequence of rapid BP lowering.",
    "id": 74
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 27-year-old woman is newly diagnosed with hypertension and has no family history or typical risk factors. Which additional finding would most strongly support fibromuscular dysplasia as the underlying cause?",
    "options": {
      "A": "A blood pressure differential between the arms and legs",
      "B": "Central obesity with purple striae and proximal muscle weakness",
      "C": "Loud snoring with witnessed apneas and daytime sleepiness",
      "D": "A systolic-diastolic bruit heard over the epigastrium or flank"
    },
    "answer": "D",
    "explanation": "Fibromuscular dysplasia causes renovascular hypertension in young women, and an abdominal or flank bruit is the classic examination clue prompting renal artery imaging. One of the other choices describes Cushing syndrome, a different secondary cause. Another choice describes obstructive sleep apnea, unrelated to renal artery pathology. The remaining choice describes aortic coarctation, which involves upper-versus-lower extremity pressure discrepancy rather than a bruit.",
    "id": 75
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 40-year-old man reports recurrent episodes of pounding headache, palpitations, and profuse sweating, during which his blood pressure spikes markedly. Between episodes he feels well. Which test is most appropriate to evaluate the suspected diagnosis?",
    "options": {
      "A": "Aldosterone-to-renin ratio drawn during an asymptomatic period",
      "B": "Plasma free metanephrines or 24-hour urine fractionated metanephrines",
      "C": "Overnight polysomnography to evaluate for sleep-disordered breathing",
      "D": "Renal artery duplex ultrasonography to assess for stenosis"
    },
    "answer": "B",
    "explanation": "The paroxysmal triad of headache, palpitations, and diaphoresis with labile blood pressure is classic for pheochromocytoma, best evaluated with plasma free or urinary fractionated metanephrines, which have superior sensitivity to older catecholamine assays. One of the other choices screens for primary aldosteronism, which does not present with paroxysmal symptoms. Another choice evaluates sleep apnea, which lacks this episodic symptom pattern. The remaining choice evaluates renovascular disease, not a paroxysmal catecholamine-driven syndrome.",
    "id": 76
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 29-year-old woman at 32 weeks' gestation presents with a blood pressure of 165/110 mmHg, new headache, and blurred vision. Urinalysis shows new proteinuria. Which statement about her management is correct?",
    "options": {
      "A": "She should be managed as outpatient hypertensive urgency with oral agents only",
      "B": "She requires reassurance since her symptoms reflect normal pregnancy-related discomfort",
      "C": "She should be presumed to have preeclampsia and referred for urgent obstetric evaluation",
      "D": "She should have renal artery imaging prioritized before any obstetric consultation"
    },
    "answer": "C",
    "explanation": "New severe hypertension after 20 weeks' gestation with headache, visual symptoms, and proteinuria meets criteria for preeclampsia, which carries a lower threshold for aggressive intervention and mandates urgent obstetric referral. One of the other choices dangerously understates the risk of an obstetric emergency by treating it as routine urgency. Another choice ignores clear red-flag symptoms of end-organ involvement. The remaining choice misdirects the workup toward an unrelated secondary cause instead of the urgent obstetric pathway.",
    "id": 77
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 50-year-old woman is found to have a blood pressure of 190/122 mmHg using a standard adult cuff on her large upper arm, with no other findings. What is the most likely explanation warranting exclusion first?",
    "options": {
      "A": "Aortic coarctation causing elevated upper extremity pressures",
      "B": "Undiagnosed pheochromocytoma causing paroxysmal hypertension",
      "C": "An undersized cuff producing a spuriously elevated reading",
      "D": "Primary aldosteronism presenting with a normal serum potassium"
    },
    "answer": "C",
    "explanation": "A cuff that is too small for the arm circumference is one of the most common and easily correctable causes of a falsely elevated blood pressure reading and should be excluded before further workup. One of the other choices requires paroxysmal symptoms not described here. Another choice typically presents in younger patients with pulse or pressure discrepancies, not simply an isolated high reading. The remaining choice is a secondary cause considered only after confirming the reading is genuinely elevated.",
    "id": 78
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 55-year-old man with severe hypertension undergoes fundoscopic examination revealing bilateral papilledema. He otherwise feels completely well. How should this finding be interpreted?",
    "options": {
      "A": "As an incidental finding unrelated to his blood pressure requiring no action",
      "B": "As a sign of white-coat effect that will resolve with home monitoring",
      "C": "As evidence of malignant hypertension requiring emergency-level management",
      "D": "As a normal finding common in longstanding, well-controlled hypertension"
    },
    "answer": "C",
    "explanation": "Papilledema signals malignant hypertension with ongoing target-organ injury and should be treated with emergency urgency even when the patient appears otherwise well. One of the other choices ignores that papilledema is a definitive red flag regardless of subjective wellbeing. Another choice confuses a structural fundoscopic finding with a transient measurement phenomenon. The remaining choice is incorrect since papilledema is never a benign or expected finding in hypertension.",
    "id": 79
  },
  {
    "chapter": 8,
    "domain": "Cardiovascular",
    "question": "A 48-year-old man on hydrochlorothiazide, amlodipine, and lisinopril at maximum doses still has a blood pressure of 168/104 mmHg with confirmed medication adherence. What does this clinical scenario represent, and what should follow?",
    "options": {
      "A": "Hypertensive urgency, requiring immediate hospital admission for observation",
      "B": "Resistant hypertension, warranting targeted evaluation for secondary causes",
      "C": "White-coat hypertension, requiring ambulatory blood pressure monitoring only",
      "D": "Normal treatment response, requiring no further diagnostic evaluation"
    },
    "answer": "B",
    "explanation": "Blood pressure remaining above goal despite three adequately dosed agents, including a diuretic, defines resistant hypertension and is itself an indication to pursue targeted secondary causes such as primary aldosteronism. One of the other choices misclassifies a chronic control problem as an acute emergency requiring admission. Another choice is unlikely given confirmed adherence and consistently elevated readings on multiple agents. Normal treatment response overlooks that resistant hypertension by definition warrants further evaluation rather than being dismissed as normal.",
    "id": 80
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A 68-year-old man develops sudden dyspnea and pleuritic chest pain after central line placement. On exam he is hypotensive and tachycardic with absent breath sounds on the right. What is the most appropriate immediate action?",
    "options": {
      "A": "Obtain an upright chest radiograph to confirm the diagnosis first",
      "B": "Start empiric antibiotics for suspected healthcare-associated pneumonia",
      "C": "Order CT pulmonary angiography to exclude a large embolism",
      "D": "Perform needle decompression without waiting for imaging confirmation"
    },
    "answer": "D",
    "explanation": "Unilateral absent breath sounds with hypotension and tachycardia after a procedure known to cause pneumothorax is the classic presentation of tension pneumothorax, which is a clinical diagnosis in an unstable patient and requires immediate needle decompression rather than waiting for radiographic confirmation. Obtaining a chest radiograph first would dangerously delay life-saving treatment. CT pulmonary angiography is inappropriate because the patient is unstable and the presentation does not point primarily to PE. Empiric antibiotics do not address the immediate hemodynamic threat of a tension pneumothorax.",
    "id": 81
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A 45-year-old woman with known COPD presents with her third exacerbation this year, but this time she reports new pleuritic chest pain and hypoxemia that seems disproportionate to her radiograph. Which reasoning error is most important to avoid here?",
    "options": {
      "A": "Assuming psychogenic dyspnea because her prior exacerbations were benign",
      "B": "Over-testing with unnecessary point-of-care ultrasound in a stable patient",
      "C": "Delaying oxygen supplementation until the arterial blood gas returns",
      "D": "Anchoring on the chronic COPD diagnosis without screening for a superimposed process"
    },
    "answer": "D",
    "explanation": "Patients with known COPD are especially vulnerable to anchoring on their baseline diagnosis, and new pleuritic pain with disproportionate hypoxemia should prompt active screening for a superimposed process such as pneumonia, pneumothorax, or PE rather than assuming a routine exacerbation. Point-of-care ultrasound is actually encouraged as a rapid bedside adjunct, not an overused test. Oxygen should be given immediately, not delayed for blood gas results. Psychogenic dyspnea is a diagnosis of exclusion and is not suggested by this presentation with objective hypoxemia and pleuritic pain.",
    "id": 82
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A young woman presents with acute dyspnea, facial and lip swelling, and diffuse urticaria within minutes of eating shellfish, along with hypotension. Which mechanism best explains her dyspnea?",
    "options": {
      "A": "Kussmaul respirations compensating for severe metabolic acidosis",
      "B": "Laryngeal edema and bronchospasm from an anaphylactic reaction",
      "C": "Ventilation-perfusion mismatch from acute pulmonary arterial obstruction",
      "D": "Transudation of fluid into alveoli from elevated filling pressures"
    },
    "answer": "B",
    "explanation": "The rapid onset within minutes of a food exposure, together with urticaria and hypotension, is classic for anaphylaxis, in which dyspnea results from laryngeal edema and bronchospasm. Kussmaul respirations reflect DKA-related metabolic acidosis, not an allergic trigger. Ventilation-perfusion mismatch describes pulmonary embolism, which lacks the urticaria and clear allergen exposure seen here. Alveolar transudation describes cardiogenic pulmonary edema, which does not explain the urticaria or the temporal link to food ingestion.",
    "id": 83
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A 30-year-old woman in her third trimester of pregnancy reports gradually worsening breathlessness over several weeks that does not limit her ability to talk or walk. Which statement about her presentation is most accurate?",
    "options": {
      "A": "This pattern strongly suggests an underlying pulmonary embolism given pregnancy risk",
      "B": "This pattern is diagnostic of peripartum cardiomyopathy requiring echocardiography",
      "C": "This presentation should be assumed to represent an amniotic fluid embolism",
      "D": "This is likely physiologic dyspnea of pregnancy given the gradual, mild course"
    },
    "answer": "D",
    "explanation": "Physiologic dyspnea of pregnancy is common in the third trimester, gradual in onset, and does not impair speech or usual activity, matching this patient's presentation. Peripartum cardiomyopathy typically presents with orthopnea and edema and is not diagnosed by history alone without further evaluation. Amniotic fluid embolism is a rare, catastrophic, sudden-onset event tied to labor or delivery, not a gradual weeks-long course. While pregnancy raises PE risk, the mild gradual tempo described here is not the typical acute pattern of PE, though clinicians should still maintain some threshold for objective testing.",
    "id": 84
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A patient with dyspnea, hypotension, muffled heart sounds, and distended neck veins is evaluated in the emergency department. Which underlying process best explains this constellation of findings?",
    "options": {
      "A": "Cardiac tamponade impairing diastolic filling and cardiac output",
      "B": "Tension pneumothorax causing mediastinal shift and venous obstruction",
      "C": "Massive pulmonary embolism causing acute right ventricular strain",
      "D": "Acute decompensated heart failure with elevated filling pressures"
    },
    "answer": "A",
    "explanation": "Hypotension, muffled heart sounds, and elevated jugular venous pressure constitute Beck's triad, which is classic for cardiac tamponade impairing diastolic filling and reducing cardiac output. Tension pneumothorax typically presents with unilateral absent breath sounds rather than muffled heart sounds. Massive PE can cause hypotension and elevated JVP from right heart strain but does not classically produce muffled heart sounds. Heart failure typically presents with bibasilar crackles and orthopnea rather than muffled heart sounds and the full triad described here.",
    "id": 85
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A patient with a history of prior venous thromboembolism presents with sudden dyspnea alone, no pleuritic pain, no hemoptysis, and mild tachycardia. Why is this presentation clinically important to recognize?",
    "options": {
      "A": "Because isolated dyspnea without pain essentially excludes pulmonary embolism",
      "B": "Because pulmonary embolism often presents with isolated dyspnea and is easily missed",
      "C": "Because this pattern is classic for anaphylaxis and warrants epinephrine",
      "D": "Because isolated dyspnea always indicates a purely psychogenic process"
    },
    "answer": "B",
    "explanation": "The chapter specifically notes that PE is notorious for presenting with dyspnea alone, without pleuritic pain or hemoptysis, making it easy to miss, especially in a patient with VTE risk factors such as prior VTE. Isolated dyspnea does not exclude PE; in fact it is a well-documented atypical presentation. Anaphylaxis requires an exposure history and typically involves urticaria or hypotension, which are absent here. Psychogenic dyspnea is a diagnosis of exclusion and should not be assumed in a patient with VTE risk factors without objective workup.",
    "id": 86
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "In a patient with acute undifferentiated dyspnea and no obvious single explanation, which diagnostic strategy does the chapter recommend as most appropriate?",
    "options": {
      "A": "Sequential testing, ordering each study only after the prior result returns",
      "B": "Obtaining only a chest radiograph before considering any other studies",
      "C": "Deferring all testing until vital signs clearly indicate a single category",
      "D": "Parallel testing, obtaining radiograph, ECG, labs, and oxygen simultaneously"
    },
    "answer": "D",
    "explanation": "The chapter emphasizes that acute dyspnea warrants parallel rather than sequential testing, with chest radiograph, cardiac monitoring, ECG, basic labs, troponin, and oxygen initiated simultaneously given the narrow therapeutic windows of many dangerous causes. Sequential testing is explicitly contrasted as the approach appropriate to chronic, not acute, dyspnea. Deferring testing until a single category is clear risks dangerous delay. Relying on chest radiograph alone ignores the value of simultaneous cardiac and laboratory evaluation.",
    "id": 87
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A patient with known severe asthma who was wheezing loudly now appears to have a silent chest on auscultation. How should this finding be interpreted?",
    "options": {
      "A": "As reassuring evidence that bronchospasm has resolved with treatment",
      "B": "As an expected finding after adequate bronchodilator administration",
      "C": "As a sign of severe airflow limitation representing a true emergency",
      "D": "As an incidental finding unrelated to the severity of the exacerbation"
    },
    "answer": "C",
    "explanation": "A silent chest in severe asthma indicates airflow so severely limited that turbulent sound can no longer be generated, representing a true emergency rather than improvement. It should never be mistaken for resolution of bronchospasm, since the absence of wheeze reflects worsening, not better, airflow. This finding is not an expected benign response to bronchodilators. It is highly significant, not incidental, and demands immediate escalation of care.",
    "id": 88
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A patient presents with dyspnea that worsens specifically when upright and improves when lying flat, along with oxygen desaturation in the upright position. This platypnea-orthodeoxia pattern is most suggestive of which process?",
    "options": {
      "A": "Diaphragmatic splinting from a large pleural effusion at the lung base",
      "B": "Elevated left-sided filling pressures typical of decompensated heart failure",
      "C": "Bronchospasm and mucus plugging typical of an asthma exacerbation",
      "D": "A right-to-left shunt such as a patent foramen ovale or hepatopulmonary syndrome"
    },
    "answer": "D",
    "explanation": "Platypnea-orthodeoxia, worsening dyspnea and desaturation when upright that improves supine, is a specific finding for a right-to-left shunt such as a patent foramen ovale or hepatopulmonary syndrome. This is the opposite pattern from orthopnea seen in heart failure, where symptoms worsen when lying flat, not when upright. Asthma exacerbations are not characteristically positional in this specific manner. Pleural effusion causing positional dyspnea does not typically produce this distinctive upright desaturation pattern.",
    "id": 89
  },
  {
    "chapter": 9,
    "domain": "Pulmonary",
    "question": "A patient with chronic pain management on long-term opioids presents with unexplained tachypnea, tinnitus, and altered mental status. Which condition should be specifically considered given this combination?",
    "options": {
      "A": "Community-acquired pneumonia with early sepsis and reactive tachypnea",
      "B": "Simple opioid overdose causing isolated respiratory depression and hypoventilation",
      "C": "Psychogenic hyperventilation syndrome from underlying chronic pain anxiety",
      "D": "Salicylate toxicity causing mixed respiratory alkalosis and metabolic acidosis"
    },
    "answer": "D",
    "explanation": "Tachypnea, tinnitus, and altered mental status in a patient with a history of chronic pain management should raise concern for salicylate toxicity, which produces a mixed respiratory alkalosis and metabolic acidosis. Opioid overdose classically causes respiratory depression with a slow, not rapid, respiratory rate, which does not fit this picture. Psychogenic hyperventilation is a diagnosis of exclusion and does not typically produce tinnitus or altered mental status. Pneumonia would not specifically explain the tinnitus described in this vignette.",
    "id": 90
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 68-year-old man reports 6 months of progressive exertional dyspnea and dry cough. Chest x-ray is normal. Exam reveals digital clubbing and fine bibasilar crackles that do not clear with cough. Which diagnosis should be most strongly suspected?",
    "options": {
      "A": "Uncomplicated COPD, because smoking is the most common cause of chronic dyspnea",
      "B": "Interstitial lung disease, because clubbing and Velcro crackles are classic bedside clues",
      "C": "Deconditioning, because the chest x-ray is normal and reassuring",
      "D": "Panic disorder, because functional dyspnea is common in this age group"
    },
    "answer": "B",
    "explanation": "Digital clubbing combined with fine, high-pitched bibasilar crackles that persist despite cough is a classic and specific bedside combination for interstitial lung disease, and a normal chest radiograph does not exclude ILD since early disease is often radiographically silent. COPD is distinctly unlikely because clubbing is uncommon in uncomplicated COPD. Deconditioning is a diagnosis of exclusion and should not be invoked when exam findings point to an organic cause. Panic disorder does not produce clubbing or crackles and should not be assumed just from a normal chest x-ray.",
    "id": 91
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 55-year-old woman with obesity and hypertension has exertional dyspnea. Echocardiogram shows a normal, even hyperdynamic ejection fraction. Which mechanism best explains her symptoms?",
    "options": {
      "A": "Reduced forward output from severely impaired systolic contractile function",
      "B": "Impaired ventricular relaxation and compliance despite preserved ejection fraction",
      "C": "Airway obstruction and air trapping from long-standing cigarette exposure",
      "D": "Reduced oxygen-carrying capacity from an undiagnosed hemolytic process"
    },
    "answer": "B",
    "explanation": "HFpEF is increasingly common in older, hypertensive, obese patients and causes dyspnea through impaired diastolic relaxation and compliance despite a normal or hyperdynamic ejection fraction, matching this vignette exactly. Reduced systolic function describes HFrEF, which is excluded by the normal ejection fraction. Airway obstruction from smoking describes COPD, which is not suggested by the given findings. Hemolytic anemia is a hematologic cause unrelated to the echocardiographic findings described.",
    "id": 92
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 60-year-old man with progressive dyspnea develops exertional presyncope. A systolic murmur is noted. What is the most appropriate next step?",
    "options": {
      "A": "Urgent echocardiography, because this pattern suggests severe aortic stenosis",
      "B": "Outpatient pulmonary function testing, because obstructive lung disease is most likely",
      "C": "Reassurance and deconditioning counseling, because presyncope is usually benign",
      "D": "Empiric diuretic therapy, because volume overload is the most common cause"
    },
    "answer": "A",
    "explanation": "Exertional dyspnea with syncope or presyncope is a critical red flag for fixed or dynamic obstruction to cardiac output, most classically severe aortic stenosis, and warrants urgent echocardiography rather than deferred workup given the risk of sudden cardiac death. Pulmonary function testing does not address the cardiac obstruction suggested by the murmur and presyncope. Reassurance is dangerous because exertional presyncope should be treated as cardiac or pulmonary vascular until proven otherwise. Empiric diuretics do not address a valvular obstruction and could worsen forward flow in severe aortic stenosis.",
    "id": 93
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A patient has chronic dyspnea. Spirometry shows reduced FVC with a preserved FEV1/FVC ratio, and DLCO is reduced. Which evaluation should follow next?",
    "options": {
      "A": "Right heart catheterization to directly measure pulmonary artery pressure",
      "B": "Bronchodilator challenge testing to confirm a diagnosis of asthma",
      "C": "High-resolution CT of the chest to evaluate for interstitial lung disease",
      "D": "Maximal inspiratory and expiratory pressure testing for respiratory muscle weakness"
    },
    "answer": "C",
    "explanation": "A restrictive pattern (reduced FVC, preserved or increased FEV1/FVC ratio) with a reduced DLCO strongly signals interstitial lung disease and should prompt high-resolution CT. Bronchodilator testing is used to assess reversibility in an obstructive pattern, not a restrictive one. Right heart catheterization is reserved for suspected pulmonary vascular disease when PFTs and cardiac workup are normal. MIP/MEP testing is used to detect neuromuscular weakness, typically after cardiac and pulmonary testing including PFTs are unrevealing, not in the setting of an already-abnormal restrictive pattern.",
    "id": 94
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 45-year-old woman reports orthopnea requiring three pillows. Cardiac workup including echocardiogram and natriuretic peptides is entirely normal. What alternative mechanism should be considered for her orthopnea?",
    "options": {
      "A": "Elevated pulmonary venous pressure from left-sided heart failure",
      "B": "Diaphragmatic weakness causing loss of mechanical advantage when supine",
      "C": "Airflow obstruction and air trapping from underlying emphysema",
      "D": "Reduced oxygen-carrying capacity from underlying iron deficiency anemia"
    },
    "answer": "B",
    "explanation": "Orthopnea is classically cardiac, but when a thorough cardiac evaluation is normal, diaphragmatic weakness should be considered because the diaphragm loses its normal mechanical advantage in the supine position, producing orthopnea through a distinct neuromuscular mechanism. Elevated pulmonary venous pressure is the cardiac mechanism already excluded by a normal workup. Airflow obstruction from emphysema does not classically produce positional orthopnea. Anemia causes exertional dyspnea through reduced oxygen delivery, not a positional supine mechanism.",
    "id": 95
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 50-year-old former shipyard worker presents with progressive dyspnea and dry cough over two years. Which historical detail is most important to elicit specifically and directly?",
    "options": {
      "A": "Family history of early coronary artery disease in first-degree relatives",
      "B": "Occupational asbestos exposure history from shipbuilding or insulation work",
      "C": "Recent international travel history for possible infectious exposure",
      "D": "Dietary history including recent changes in sodium and fluid intake"
    },
    "answer": "B",
    "explanation": "Occupational exposure history, including asbestos exposure from shipbuilding, is essential in evaluating chronic dyspnea and ILD risk, and patients rarely volunteer this decades-old history unless asked directly, especially given his shipyard occupation. Family cardiac history is less relevant to this presentation of progressive dry cough and dyspnea over years. Travel history is more relevant to acute or subacute infectious dyspnea, not a two-year indolent course. Dietary sodium history is more pertinent to volume-related cardiac dyspnea than to this occupational exposure scenario.",
    "id": 96
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A patient with known COPD and obesity reports worsening dyspnea. Initial workup is attributed to deconditioning. According to sound clinical reasoning, what should occur before finalizing this label?",
    "options": {
      "A": "A trial of empiric antibiotics to exclude an occult respiratory infection",
      "B": "Immediate referral for bariatric surgery regardless of other findings",
      "C": "Discontinuation of all pulmonary medications to reassess baseline symptoms",
      "D": "A search for objective evidence and drivers such as anemia or occult cardiac disease"
    },
    "answer": "D",
    "explanation": "Deconditioning should be reached only after reasonable objective testing is unrevealing and should prompt a search for what is driving it, such as anemia, unrecognized cardiac or pulmonary limitation, depression, or pain, rather than functioning as a default label. Bariatric surgery referral is premature without first identifying modifiable contributors. Stopping pulmonary medications in a patient with known COPD risks clinical worsening and is not supported reasoning. Empiric antibiotics address infection, not the diagnostic uncertainty around deconditioning as a label.",
    "id": 97
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A patient undergoes cardiopulmonary exercise testing for unexplained chronic dyspnea after normal cardiac and pulmonary workup. Results show early anaerobic threshold with normal breathing reserve and normal oxygen pulse. What does this pattern suggest?",
    "options": {
      "A": "A cardiac limitation from inadequate stroke volume augmentation during exertion",
      "B": "A deconditioning pattern reflecting peripheral muscle limitation rather than cardiopulmonary disease",
      "C": "A ventilatory limitation from an occult obstructive or restrictive lung process",
      "D": "A pulmonary vascular pattern with disproportionate dead space ventilation and desaturation"
    },
    "answer": "B",
    "explanation": "Early anaerobic threshold with preserved breathing reserve and normal oxygen pulse indicates the exercise limitation is peripheral and related to muscle conditioning rather than central cardiac or pulmonary impairment, consistent with deconditioning. A cardiac limitation would show an abnormal oxygen pulse, which is explicitly normal here. A ventilatory limitation would show a reduced breathing reserve near the maximal voluntary ventilation, which is not present. A pulmonary vascular pattern would show disproportionate dead space ventilation and desaturation, neither of which is described.",
    "id": 98
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A 62-year-old man with a 40-pack-year smoking history presents with chronic dyspnea, hemoptysis, and 15 pounds of unintentional weight loss over three months. What is the most appropriate next step?",
    "options": {
      "A": "Routine spirometry alone with follow-up scheduled in three months",
      "B": "Prompt cross-sectional imaging to evaluate for underlying malignancy",
      "C": "Empiric antibiotic therapy followed by watchful waiting at home",
      "D": "Reassurance that weight loss reflects deconditioning-related reduced appetite"
    },
    "answer": "B",
    "explanation": "Dyspnea with hemoptysis and unintentional weight loss, particularly in a patient with significant smoking history, raises concern for malignancy and warrants prompt cross-sectional imaging rather than a watch-and-wait approach. Routine spirometry alone does not address the urgent concern for a mass lesion or airway obstruction from cancer. Empiric antibiotics with watchful waiting delays necessary imaging in a high-risk presentation. Attributing weight loss to deconditioning ignores an explicit red-flag combination requiring expedited evaluation.",
    "id": 99
  },
  {
    "chapter": 10,
    "domain": "Pulmonary",
    "question": "A patient has chronic dyspnea with elevated jugular venous pressure, a loud P2, and a right ventricular heave, but the left heart examination and initial echocardiogram views are unremarkable. What should be suspected?",
    "options": {
      "A": "Simple obesity-related restrictive chest wall physiology alone",
      "B": "Isolated left ventricular diastolic dysfunction from hypertensive heart disease",
      "C": "Pulmonary hypertension with right ventricular pressure overload",
      "D": "Iron deficiency anemia from an occult gastrointestinal source"
    },
    "answer": "C",
    "explanation": "A loud P2 and palpable right ventricular heave are specific bedside clues to pulmonary hypertension and right ventricular pressure overload, and these findings should prompt further echocardiographic evaluation even when the left heart exam is unremarkable. Left ventricular diastolic dysfunction would be expected to show left-sided exam findings, not right-sided ones like a heave and loud P2. Obesity-related restrictive physiology does not explain a right ventricular heave or loud P2. Anemia does not produce these specific right heart pressure-overload findings.",
    "id": 100
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A 28-year-old presents with cough for 5 days, mild rhinorrhea, sore throat, and no fever or dyspnea. Lungs are clear. What is the best next step?",
    "options": {
      "A": "Order a chest radiograph to exclude pneumonia before reassurance",
      "B": "Begin a trial of inhaled corticosteroids for cough-variant asthma",
      "C": "Start empiric antibiotics for presumed acute bronchitis",
      "D": "Reassure and provide symptomatic care with safety-netting advice"
    },
    "answer": "D",
    "explanation": "A cough of only a few days with mild upper respiratory symptoms and a normal exam has an overwhelming pretest probability of uncomplicated viral illness, so reassurance, symptomatic management, and safety-netting are appropriate. Chest radiography has low yield in this classic presentation and is not indicated without red flags. Antibiotics are not warranted since acute bronchitis is largely viral. Empiric asthma therapy is premature without any suggestive history or exam findings.",
    "id": 101
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A 45-year-old nonsmoker has had a cough for 10 weeks with a normal chest exam. Chest radiograph has not yet been obtained. What is the most appropriate next step?",
    "options": {
      "A": "Start empiric antibiotics based on sputum purulence alone",
      "B": "Proceed directly to spirometry and CT sinus imaging",
      "C": "Obtain a chest radiograph as the universal first test",
      "D": "Refer immediately for bronchoscopy without further evaluation"
    },
    "answer": "C",
    "explanation": "For chronic cough beyond eight weeks, a chest radiograph is the appropriate universal first test to exclude structural, infiltrative, or mass lesions before pursuing further workup. Advanced testing like spirometry or CT sinus imaging is reserved for cases where empiric trials fail or red flags are present, not as an initial step. Sputum color is an unreliable marker of bacterial infection and should not drive antibiotic decisions. Bronchoscopy is reserved for suspected structural airway pathology or unclear etiology after simpler steps.",
    "id": 102
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A 60-year-old with a normal chronic cough workup has a chest radiograph that is unremarkable. Which strategy is guideline-endorsed for identifying the cause?",
    "options": {
      "A": "Simultaneous empiric trials of antihistamine, inhaled steroid, and acid suppression",
      "B": "Sequential single-variable empiric trials targeting the most likely cause first",
      "C": "Immediate spirometry with bronchoprovocation testing for every patient",
      "D": "CT chest imaging regardless of radiograph findings or symptom pattern"
    },
    "answer": "B",
    "explanation": "The guideline-endorsed strategy after a normal chest radiograph is a sequential, single-variable empiric-treatment-trial approach, treating the most probable cause first and assessing response before moving to the next. Starting multiple treatments simultaneously makes it impossible to determine which intervention worked and leaves the patient on unnecessary long-term medications. Advanced testing like spirometry is reserved for trial failures, not first-line use in every patient. CT chest is not routinely indicated when the radiograph is normal and no red flags exist.",
    "id": 103
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A patient on lisinopril for 14 months develops new chronic cough. The clinician dismisses the ACE inhibitor as a cause because the timing does not fit typical onset. Why is this reasoning flawed?",
    "options": {
      "A": "ACE inhibitor cough can begin months after starting therapy, sometimes over six months",
      "B": "ACE inhibitor cough only occurs within the first week of therapy",
      "C": "ACE inhibitor cough requires confirmatory bronchoscopy before discontinuation is considered",
      "D": "ACE inhibitor cough is always accompanied by classic heartburn symptoms"
    },
    "answer": "A",
    "explanation": "ACE inhibitor-induced cough can have delayed onset, sometimes well over six months into therapy, because the underlying mechanism of bradykinin and substance P accumulation is a pharmacologic effect that can manifest at variable time points. This means a long duration of stable therapy does not rule out the medication as a cause. The other options are incorrect: onset is not limited to the first week, discontinuation trial (not bronchoscopy) is the correct diagnostic maneuver, and heartburn is unrelated to ACE inhibitor cough.",
    "id": 104
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A 55-year-old with 40-pack-year smoking history presents with a new cough pattern and a concurrent mild upper respiratory infection. What is the most appropriate approach?",
    "options": {
      "A": "Attribute the cough entirely to the concurrent viral infection and reassure",
      "B": "Treat empirically for GERD-associated cough before further evaluation",
      "C": "Defer any workup until the viral infection has fully resolved",
      "D": "Obtain imaging to evaluate for lung cancer despite the plausible viral explanation"
    },
    "answer": "D",
    "explanation": "A new or changed cough pattern in an older smoker warrants imaging to evaluate for malignancy even when a seemingly adequate benign explanation is present, since a concurrent trivial illness does not exclude a second, more serious process. Attributing the cough entirely to the viral infection risks delayed lung cancer diagnosis, a recognized cognitive trap. Empiric GERD treatment is not the priority given the smoking risk factors present. Deferring workup until the infection resolves unnecessarily delays detection of a potentially serious diagnosis.",
    "id": 105
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A patient with chronic cough has purulent yellow sputum. The patient requests antibiotics based on the sputum color. What should the clinician explain?",
    "options": {
      "A": "Purulent sputum reliably confirms bacterial infection requiring antibiotics",
      "B": "Antibiotics should be started regardless of the underlying etiology",
      "C": "Purulent sputum excludes asthma and viral etiologies as possible causes",
      "D": "Sputum color alone is an imperfect discriminator of bacterial versus nonbacterial cause"
    },
    "answer": "D",
    "explanation": "Purulent sputum reflects the presence of inflammatory cells and can occur in viral bronchitis, asthma, and other noninfectious inflammatory states, not only bacterial infection, so it should be treated as one data point rather than a definitive marker. Believing purulence reliably confirms bacterial infection is a common source of antibiotic overuse. Purulent sputum does not exclude asthma or viral causes, since these can also produce purulent-appearing sputum. Starting antibiotics regardless of etiology contradicts the chapter's emphasis on avoiding unnecessary antibiotic use.",
    "id": 106
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A patient with chronic cough undergoes a trial of an inhaled bronchodilator for suspected cough-variant asthma but stops after only a few days due to no immediate effect. How should this trial be interpreted?",
    "options": {
      "A": "As a definitive treatment failure ruling out cough-variant asthma",
      "B": "As confirmation that GERD is the more likely underlying cause",
      "C": "As evidence that spirometry is now contraindicated in this patient",
      "D": "As an inadequate trial, since adequate duration is generally several weeks"
    },
    "answer": "D",
    "explanation": "A trial of inhaled therapy for suspected cough-variant asthma requires an adequate duration, generally several weeks, to allow airway inflammation to improve, so stopping after only a few days is not an interpretable trial. Treating this as a definitive failure risks prematurely abandoning a viable diagnosis. Spirometry with bronchoprovocation remains a reasonable next step when cough-variant asthma is still suspected despite an unrevealing trial, not something rendered contraindicated. An inadequate asthma trial does not by itself provide evidence favoring GERD as the cause.",
    "id": 107
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "An HIV-positive patient with a low CD4 count presents with chronic cough. How should the diagnostic approach differ from an immunocompetent patient?",
    "options": {
      "A": "Apply the same sequential empiric-trial approach used for immunocompetent patients",
      "B": "Pursue earlier imaging and consider opportunistic infections with a lower threshold",
      "C": "Delay imaging until several empiric trials of the 'big three' have failed",
      "D": "Assume postnasal drip is the cause given its overall high prevalence"
    },
    "answer": "B",
    "explanation": "In immunocompromised patients, the differential must broaden to include opportunistic infections such as Pneumocystis pneumonia, tuberculosis, and fungal disease, and imaging along with specialist referral should occur earlier given the higher risk of delaying diagnosis. The standard sequential empiric-trial approach used in immunocompetent patients is less appropriate here because it risks dangerous delays. Waiting for multiple failed trials before imaging is exactly the pattern that should be avoided in this population. Assuming a common immunocompetent cause like postnasal drip ignores the substantially broadened differential required in immunosuppression.",
    "id": 108
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A patient reports a single episode of blood-streaked sputum after a vigorous coughing fit during a 4-day acute cough illness, otherwise appearing well. How should this be interpreted?",
    "options": {
      "A": "As a definite sign of pulmonary embolism requiring immediate anticoagulation",
      "B": "As true hemoptysis requiring urgent bronchoscopy regardless of clinical appearance",
      "C": "As trivial blood-streaking not requiring further evaluation given the brief timeline",
      "D": "As confirmation of malignancy requiring same-day oncology referral"
    },
    "answer": "C",
    "explanation": "Trivial blood-streaking attributable to vigorous coughing is distinguished from true hemoptysis, which is the actual red flag requiring evaluation for malignancy or pulmonary embolism regardless of cough duration. This description fits the trivial category rather than true hemoptysis, so urgent bronchoscopy is not automatically indicated. Pulmonary embolism cannot be confirmed from this history alone, and immediate anticoagulation without further workup would be inappropriate. Malignancy is not confirmed by a single episode of streaking, and same-day oncology referral is premature without further evaluation of true hemoptysis being present.",
    "id": 109
  },
  {
    "chapter": 11,
    "domain": "Pulmonary",
    "question": "A patient with refractory chronic cough has had thorough, adequately conducted trials for upper airway cough syndrome, asthma, and GERD, all without improvement, and ACE inhibitor use and red flags have been excluded. Which concept becomes clinically relevant?",
    "options": {
      "A": "Cough hypersensitivity syndrome, a sensitized cough reflex arc disorder",
      "B": "Acute bronchitis, since viral causes are the most common overall",
      "C": "Foreign body aspiration, since it is the leading cause of refractory cough",
      "D": "Pertussis, since it commonly presents after eight weeks of symptoms"
    },
    "answer": "A",
    "explanation": "When cough truly persists despite thorough evaluation and treatment of all identifiable causes, cough hypersensitivity syndrome becomes relevant, reframing the cough as a neurosensory disorder with a pathologically sensitized reflex arc rather than a diagnostic failure. Acute bronchitis is a self-limited viral entity unrelated to a refractory chronic presentation of this kind. Foreign body aspiration is suggested by a preceding choking history, not by failure of the standard chronic cough trials. Pertussis typically presents in the acute-to-subacute window with paroxysmal fits, not as a cause of refractory chronic cough after months of evaluation.",
    "id": 110
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A 58-year-old with a 40-pack-year smoking history reports a single episode of blood-streaked sputum after a mild cold. He feels otherwise well. What is the most appropriate next step?",
    "options": {
      "A": "Reassure and treat presumptively for bronchitis with follow-up only if symptoms recur",
      "B": "Start empiric antibiotics and repeat sputum culture in two weeks",
      "C": "Obtain chest imaging and pursue malignancy workup despite the plausible benign explanation",
      "D": "Order coagulation studies only, since bleeding is likely mucosal from coughing"
    },
    "answer": "C",
    "explanation": "In a smoker above the age threshold for lung cancer risk, hemoptysis always warrants a malignancy workup, even when a benign explanation like a recent cold seems to fit, because bronchitis and an early tumor can coexist. One of the other choices is wrong because accepting the comfortable diagnosis without imaging risks a delayed cancer diagnosis, which is explicitly described as a dangerous cognitive trap. Another choice is wrong because there is no evidence of infection (no fever or purulent sputum) to justify empiric antibiotics. The remaining choice is wrong because coagulation studies are useful but do not address the primary concern of malignancy in this demographic.",
    "id": 111
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient with a history of treated pulmonary tuberculosis presents with recurrent, sometimes brisk hemoptysis. Chest CT shows a residual apical cavity containing a mobile soft-tissue mass. What is the most likely cause of the bleeding?",
    "options": {
      "A": "Pulmonary arteriovenous malformation forming within the residual cavity space",
      "B": "Bronchogenic carcinoma arising de novo within the healed cavity wall",
      "C": "Reactivation tuberculosis eroding directly into the pulmonary artery",
      "D": "Aspergilloma colonizing the old cavity with fragile vessels that erode with movement"
    },
    "answer": "D",
    "explanation": "A mobile mass within a pre-existing cavity, classically post-tuberculous, is the classic description of an aspergilloma, whose dense network of fragile vessels erodes with movement of the fungus ball. Reactivation TB is possible but does not typically present as a discrete mobile mass, making the choice “Reactivation tuberculosis eroding directly into the pulmonary artery” less fitting. Bronchogenic carcinoma should always be considered but is not described as forming a mobile intracavitary mass, so the choice “Bronchogenic carcinoma arising de novo within the healed cavity wall” is less likely here. Pulmonary AVMs are congenital vascular anomalies unrelated to cavity colonization, making the choice “Pulmonary arteriovenous malformation forming within the residual cavity space” inconsistent with this presentation.",
    "id": 112
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A 45-year-old presents with hemoptysis, hematuria, and a rising creatinine. Sinus crusting and joint pain are also noted. Which diagnostic category best explains this presentation?",
    "options": {
      "A": "Focal bronchiectasis with hypertrophied bronchial arterial collaterals",
      "B": "Pulmonary-renal syndrome from ANCA-associated vasculitis or anti-GBM disease",
      "C": "Mitral stenosis causing chronically elevated pulmonary venous pressure",
      "D": "Aortobronchial fistula from prior thoracic aortic graft surgery"
    },
    "answer": "B",
    "explanation": "Hemoptysis with hematuria, rising creatinine, sinus crusting, and joint pain is the classic pulmonary-renal syndrome pattern, pointing to granulomatosis with polyangiitis or Goodpasture (anti-GBM) disease. Bronchiectasis and mitral stenosis cause focal or cardiogenic bleeding without renal or sinonasal involvement, so the choice “Focal bronchiectasis with hypertrophied bronchial arterial collaterals” and C do not fit. Aortobronchial fistula presents with a herald bleed in a patient with aortic aneurysm or graft history, not with renal and sinus findings, making the choice “Aortobronchial fistula from prior thoracic aortic graft surgery” incorrect.",
    "id": 113
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient begins coughing up a large volume of bright red blood and rapidly develops hypoxemia and stridor. What is the primary mechanism of death in this scenario?",
    "options": {
      "A": "Hypovolemic shock from rapid loss of intravascular blood volume",
      "B": "Cardiogenic shock from acute right heart strain and arrhythmia",
      "C": "Asphyxiation from blood flooding the airway and blocking gas exchange",
      "D": "Septic shock from aspiration of infected material into both lungs"
    },
    "answer": "C",
    "explanation": "In massive hemoptysis, death occurs from asphyxiation because blood floods the tracheobronchial tree and obliterates the air-blood interface, requiring only a modest volume compared to what would cause hemorrhagic shock. Hypovolemic shock is not the primary threat, since the volume needed to drown the airway is far less than that needed to cause shock from blood loss, making the choice “Hypovolemic shock from rapid loss of intravascular blood volume” incorrect. Cardiogenic shock is not described as the mechanism in this chapter, ruling out the choice “Cardiogenic shock from acute right heart strain and arrhythmia”. Septic shock requires infection and time to develop, which does not match the acute presentation described, ruling out the choice “Septic shock from aspiration of infected material into both lungs”.",
    "id": 114
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient with massive hemoptysis is found to be bleeding predominantly from the right lung. Before definitive imaging or bronchoscopy can occur, which bedside maneuver best protects the patient's oxygenation?",
    "options": {
      "A": "Placing the patient upright and encouraging vigorous coughing to clear blood",
      "B": "Positioning the patient with the left, non-bleeding side dependent (down)",
      "C": "Placing the patient supine flat to maximize venous return centrally",
      "D": "Positioning the patient with the right, bleeding side dependent (down)"
    },
    "answer": "D",
    "explanation": "Positioning the bleeding side dependent uses gravity to keep blood localized to the affected lung, protecting ventilation in the good lung, which is a core bedside priority in massive hemoptysis. Positioning the non-bleeding side down would allow blood to pool into and flood the healthy lung, worsening gas exchange, making the choice “Positioning the patient with the left, non-bleeding side dependent (down)” incorrect. Lying supine does not achieve lateralization and offers no gravitational protection, making the choice “Placing the patient supine flat to maximize venous return centrally” incorrect. Encouraging vigorous coughing does not address airway protection and could worsen bleeding or distress, making the choice “Placing the patient upright and encouraging vigorous coughing to clear blood” incorrect.",
    "id": 115
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient on warfarin with a therapeutic INR develops new hemoptysis. What is the most appropriate clinical reasoning regarding the anticoagulant's role?",
    "options": {
      "A": "The therapeutic INR alone fully explains the bleeding, so no further workup is needed",
      "B": "The anticoagulant likely unmasked an underlying lesion, so structural workup is still needed",
      "C": "Anticoagulation should be reversed immediately and no imaging is required afterward",
      "D": "The patient should be switched to a direct oral anticoagulant to reduce bleeding risk"
    },
    "answer": "B",
    "explanation": "Therapeutic anticoagulation rarely causes significant hemoptysis from a structurally normal airway; it more often unmasks a pre-existing lesion such as bronchiectasis or an early tumor, so structural workup with imaging and possibly bronchoscopy remains necessary. One of the other choices is wrong because accepting the anticoagulant as sufficient explanation risks missing an underlying malignancy or lesion. Another choice is wrong because reversal alone without imaging ignores the need to identify the source. The remaining choice is wrong because switching anticoagulant classes does not address the diagnostic question of an underlying structural lesion.",
    "id": 116
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A 50-year-old smoker has three episodes of scant hemoptysis over several months. Chest radiograph and initial CT chest are both normal. What is the most appropriate next step?",
    "options": {
      "A": "Reassure the patient since two negative imaging studies effectively exclude malignancy",
      "B": "Proceed to bronchoscopy despite reassuring imaging given the recurrent pattern and smoking history",
      "C": "Repeat the chest radiograph in six months and reassess only if bleeding worsens",
      "D": "Attribute the bleeding to chronic bronchitis and discharge without further evaluation"
    },
    "answer": "B",
    "explanation": "Small central endobronchial lesions, such as carcinoid tumors or early squamous cell carcinoma, can be invisible on CT, so recurrent hemoptysis in a smoker should lower the threshold for bronchoscopy even with reassuring imaging. One of the other choices is incorrect because a single negative CT does not reliably exclude a small endobronchial lesion. Another choice is incorrect because delaying evaluation for six months risks a delayed cancer diagnosis in a high-risk patient. The remaining choice is incorrect because dismissing recurrent hemoptysis in a smoker without direct visualization ignores the described diagnostic trap.",
    "id": 117
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient with a known thoracic aortic aneurysm and prior endovascular graft repair develops a small amount of hemoptysis that resolves spontaneously. What should this finding immediately raise concern for?",
    "options": {
      "A": "A benign self-limited mucosal irritation from the aortic graft material",
      "B": "Reactivation of latent tuberculosis within a mediastinal lymph node",
      "C": "A sentinel herald bleed preceding a potentially fatal aortobronchial fistula",
      "D": "A pulmonary arteriovenous malformation related to prior surgical manipulation"
    },
    "answer": "C",
    "explanation": "In a patient with aortic aneurysm or graft history, even a modest hemoptysis episode may be a herald bleed warning of an aortobronchial or aortoesophageal fistula, which can progress to fatal hemorrhage, so emergent imaging and vascular consultation are required. One of the other choices is incorrect because dismissing this as benign ignores the catastrophic potential of fistula formation in this specific clinical context. Another choice is incorrect because there is no mention of TB risk factors in this vignette. The remaining choice is incorrect because AVMs are typically congenital and unrelated to aortic graft history.",
    "id": 118
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient with pleuritic chest pain, hemoptysis, and recent long-haul travel is being evaluated. Which underlying mechanism best explains the hemoptysis in this setting?",
    "options": {
      "A": "Erosion of a bronchial artery collateral within dilated, infected airways",
      "B": "Diffuse alveolar capillaritis from small-vessel autoimmune vasculitis",
      "C": "Chronically elevated pulmonary venous pressure from valvular heart disease",
      "D": "Hemorrhagic necrosis of lung parenchyma distal to an occluded pulmonary vessel"
    },
    "answer": "D",
    "explanation": "Pulmonary embolism with infarction causes hemoptysis through hemorrhagic necrosis of lung parenchyma distal to the occluded vessel, often with pleuritic chest pain, and travel is a classic VTE risk factor. Diffuse alveolar capillaritis reflects vasculitis, which would present with bilateral infiltrates and systemic features rather than acute pleuritic pain after travel, making the choice “Diffuse alveolar capillaritis from small-vessel autoimmune vasculitis” incorrect. Valvular disease causing elevated venous pressure describes mitral stenosis, unrelated to travel or pleuritic pain, ruling out the choice “Chronically elevated pulmonary venous pressure from valvular heart disease”. Bronchial artery erosion describes bronchiectasis, which is a chronic process not linked to acute travel-associated risk, ruling out the choice “Erosion of a bronchial artery collateral within dilated, infected airways”.",
    "id": 119
  },
  {
    "chapter": 12,
    "domain": "Pulmonary",
    "question": "A patient reports coughing up blood that started after an episode of forceful vomiting, describing it as dark and mixed with food particles. What does this history most strongly suggest?",
    "options": {
      "A": "True hemoptysis from a bronchiectatic segment irritated by reflux",
      "B": "Diffuse alveolar hemorrhage triggered by a vasculitic flare",
      "C": "Pseudohemoptysis from an upper gastrointestinal source rather than the lungs",
      "D": "Aspirated foreign body causing granulation tissue and mucosal injury"
    },
    "answer": "C",
    "explanation": "Blood preceded by retching or vomiting, and described as dark with food particles, is characteristic of pseudohemoptysis from a gastrointestinal source rather than true pulmonary bleeding, which is typically bright red, frothy, and alkaline. One of the other choices is incorrect because bronchiectasis produces true hemoptysis associated with coughing, not vomiting, and does not present with food particles. Another choice is incorrect because diffuse alveolar hemorrhage presents with bilateral infiltrates and systemic features, not a vomiting-associated history. The remaining choice is incorrect because foreign body aspiration is typically associated with a choking event and coughing, not retching with food-particle-laden blood.",
    "id": 120
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 55-year-old woman has steady right upper quadrant pain for 8 hours after a fatty meal, fever of 38.6C, and a positive Murphy's sign on exam. Which diagnosis best fits this presentation?",
    "options": {
      "A": "Biliary colic, because the stone has already passed through the cystic duct",
      "B": "Ascending cholangitis, because bile duct infection produced the Charcot triad",
      "C": "Acute cholecystitis, because persistent obstruction caused gallbladder wall inflammation",
      "D": "Acute viral hepatitis, because hepatic capsule stretch explains the fever"
    },
    "answer": "C",
    "explanation": "Pain persisting beyond six hours with fever, leukocytosis, and a positive Murphy's sign is the classic description of acute cholecystitis from persistent cystic duct obstruction. Biliary colic is wrong because it resolves within a few hours and lacks fever or Murphy's sign. Cholangitis requires the Charcot triad of fever, jaundice, and right upper quadrant pain, and jaundice is not described here. Viral hepatitis causes capsule-stretch pain but does not produce a positive Murphy's sign.",
    "id": 121
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 58-year-old man with vascular risk factors and atrial fibrillation reports excruciating diffuse abdominal pain, but his abdominal exam is soft and only mildly tender. What is the most appropriate next step in reasoning?",
    "options": {
      "A": "Suspect mesenteric ischemia because pain out of proportion to exam is the classic clue",
      "B": "Diagnose gastroenteritis because vomiting commonly precedes this level of pain",
      "C": "Reassure the patient since a benign exam argues strongly against serious disease",
      "D": "Diagnose diverticulitis because a palpable tender mass is frequently described"
    },
    "answer": "A",
    "explanation": "Severe pain that is disproportionate to a benign-appearing exam is the classically taught hallmark of early mesenteric ischemia, especially with atrial fibrillation as an embolic risk factor. Reassurance based on a soft exam is precisely the cognitive trap the chapter warns against, since peritoneal signs only appear late after transmural infarction. Gastroenteritis does not typically cause this degree of pain-exam mismatch. Diverticulitis presents with localized left lower quadrant tenderness and a mass, not diffuse pain with a benign exam.",
    "id": 122
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 68-year-old man with a smoking history presents with sudden back and abdominal pain and a systolic blood pressure of 82 mmHg, without a palpable pulsatile mass. Which statement about the suspected diagnosis is most accurate?",
    "options": {
      "A": "Ruptured aortic aneurysm is unlikely because the classic triad is absent on exam",
      "B": "Pyelonephritis is more likely because costovertebral angle tenderness explains the findings",
      "C": "Mesenteric ischemia is more likely because lactate elevation is an early sensitive marker",
      "D": "Ruptured aortic aneurysm remains likely because the full triad is present in only a minority"
    },
    "answer": "D",
    "explanation": "The classic triad of pain, hypotension, and a pulsatile mass is present in only a minority of ruptured abdominal aortic aneurysm cases, so its absence must never be used to exclude the diagnosis. One of the other choices reflects a dangerous misconception directly contradicted by the chapter. Mesenteric ischemia is possible but lactate is described as a late, nonspecific marker, not an early sensitive one. Pyelonephritis does not typically cause hypotension from hemorrhage and is not the leading concern given this risk profile and instability.",
    "id": 123
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 24-year-old man presents with lower abdominal and groin pain that began two hours ago. Which action is most essential before pursuing an abdominal imaging workup?",
    "options": {
      "A": "Order pelvic CT immediately because time to imaging predicts surgical outcome",
      "B": "Perform a genital exam because testicular torsion can present as referred abdominal pain",
      "C": "Check serum lipase because pancreatitis commonly radiates to the groin region",
      "D": "Obtain a urinalysis because pyelonephritis typically presents with groin radiation"
    },
    "answer": "B",
    "explanation": "Testicular torsion should be considered in any male with lower abdominal or groin pain since referred pain may be perceived as abdominal, and viability declines sharply after about six hours, making a genital exam mandatory. Ordering CT first skips this rapid, low-cost bedside step that directly changes management urgency. Lipase evaluates pancreatitis, which does not classically radiate to the groin. Pyelonephritis causes flank pain with fever and dysuria, not isolated groin pain in a young man.",
    "id": 124
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 32-year-old woman with a positive urine pregnancy test presents with sudden right lower quadrant pain. Which imaging modality is most appropriate as the first-line study?",
    "options": {
      "A": "CT abdomen and pelvis with contrast because it is the default study for most causes",
      "B": "MRI without contrast because it avoids radiation regardless of pregnancy status",
      "C": "Right upper quadrant ultrasound because biliary disease is the leading concern in women",
      "D": "Pelvic ultrasound because ectopic pregnancy and adnexal pathology must be excluded first"
    },
    "answer": "D",
    "explanation": "A positive pregnancy test with abdominal pain should prompt prompt pelvic ultrasound, often transvaginal, to evaluate for ectopic pregnancy, ovarian torsion, or ruptured cyst, since these are the leading concerns and ultrasound avoids radiation. CT is the general default but should not be reflexively chosen when a positive pregnancy test points specifically toward a gynecologic evaluation. Right upper quadrant ultrasound is irrelevant to right lower quadrant pain in this context. MRI is reserved for cases where ultrasound is nondiagnostic, not as the initial study.",
    "id": 125
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "An 82-year-old woman presents with several days of vague abdominal discomfort, a soft abdomen on exam, and no fever. Which principle should most guide her evaluation?",
    "options": {
      "A": "A soft exam should not provide the same reassurance given blunted responses with age",
      "B": "Absence of fever excludes appendicitis, cholecystitis, and diverticulitis in elderly patients",
      "C": "A soft, nontender abdomen reliably excludes serious surgical pathology in this patient",
      "D": "Elderly patients rarely have vascular causes so imaging can reasonably be deferred"
    },
    "answer": "A",
    "explanation": "Elderly patients frequently have blunted pain perception, diminished fever response, and less pronounced peritoneal signs despite serious underlying pathology, so a soft abdomen cannot be trusted with the same reassurance as in younger patients. One of the other choices directly contradicts this taught principle. Fever absence does not exclude these diagnoses at any age, and it is specifically unreliable in the elderly. Elderly patients actually have a proportionally higher rate of vascular causes, which argues for a lower threshold for imaging, not deferral.",
    "id": 126
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 45-year-old man with alcohol use disorder presents with severe boring epigastric pain radiating to the back, worse when supine and improved sitting forward. Lipase returns at four times the upper limit of normal. According to the Revised Atlanta criteria, what is required to confirm acute pancreatitis here?",
    "options": {
      "A": "Characteristic pain plus lipase elevation already satisfy two required criteria",
      "B": "No further criteria are needed because lipase elevation alone is always sufficient",
      "C": "Amylase must also be measured because it adds greater specificity than lipase",
      "D": "Contrast CT is mandatory in every case regardless of clinical and lab findings"
    },
    "answer": "A",
    "explanation": "The Revised Atlanta criteria require at least two of characteristic pain, lipase or amylase greater than three times the upper limit of normal, and characteristic imaging; this patient already has both characteristic pain and markedly elevated lipase, satisfying the diagnosis without further testing. Lipase elevation alone without other features is not stated as automatically sufficient. Amylase is described as adding little incremental value once lipase is available and being less specific, not more. Imaging is only one of three possible criteria and is not mandatory when two others are already met.",
    "id": 127
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 19-year-old man has vague periumbilical pain for six hours, low-grade fever, and mild anorexia, with no clear localization on exam yet. Which statement best reflects the chapter's teaching about this presentation?",
    "options": {
      "A": "Absence of right lower quadrant localization now essentially excludes appendicitis",
      "B": "Vomiting must have preceded the pain because gastroenteritis is the most likely cause",
      "C": "This periumbilical phase can reflect early appendicitis before peritoneal irritation develops",
      "D": "The Alvarado score alone should determine discharge without further observation"
    },
    "answer": "C",
    "explanation": "Early appendicitis often presents with vague periumbilical pain from visceral afferent stretch before localizing to the right lower quadrant as parietal peritoneum becomes involved, which is why serial examination matters. The migratory pattern is helpful when present but its absence at a single time point does not exclude appendicitis. The vomiting timing relative to pain is a soft clue and not something that can be assumed. Alvarado scores support but never replace clinical judgment, especially with intermediate or evolving presentations.",
    "id": 128
  },
  {
    "chapter": 13,
    "domain": "Gastroenterology",
    "question": "A 29-year-old pregnant woman at 30 weeks gestation presents with right upper quadrant and flank pain rather than typical right lower quadrant pain. Which explanation and imaging approach best fits this scenario?",
    "options": {
      "A": "The pain reflects cholecystitis, so MRI should be skipped in favor of HIDA scan",
      "B": "This pain pattern excludes appendicitis, so no further imaging workup is needed",
      "C": "CT with contrast should be obtained immediately as the default first study",
      "D": "The gravid uterus displaces the appendix upward, so ultrasound is preferred first-line"
    },
    "answer": "D",
    "explanation": "As pregnancy progresses, the enlarging gravid uterus displaces the appendix superiorly and laterally, so appendicitis can present with right upper quadrant or flank pain rather than the classic location, and ultrasound is preferred first-line in pregnancy to minimize fetal radiation. Dismissing appendicitis based on atypical location is the exact anchoring error the chapter warns against. CT is not the default in pregnancy given radiation concerns, being reserved for cases where ultrasound and MRI are insufficient. The vignette does not support assuming cholecystitis over appendicitis, and HIDA scan is not discussed in this chapter's imaging pathway.",
    "id": 129
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 27-year-old woman reports crampy abdominal pain occurring about twice weekly for the past 8 months, associated with looser stools during pain episodes. She has no weight loss, bleeding, or nocturnal symptoms, and her exam and basic labs are normal. Which approach best reflects current Rome IV-based practice?",
    "options": {
      "A": "Diagnose somatization because no organic cause has been demonstrated yet",
      "B": "Defer diagnosis until colonoscopy and CT imaging exclude structural disease",
      "C": "Diagnose IBS now since criteria are met and no red flags are present",
      "D": "Order mesenteric duplex ultrasound because postprandial pain suggests ischemia"
    },
    "answer": "C",
    "explanation": "The Rome IV criteria allow IBS to be diagnosed positively once the symptom pattern (recurrent pain at least one day per week for three months, linked to defecation or stool changes) is met and red flags are absent, without requiring exhaustive exclusion first. One of the other choices reflects the outdated exclusion-based approach that the chapter explicitly says drives unnecessary cost and delay. Another choice is wrong because there is no basis in the vignette for a psychiatric label, and the chapter warns against premature psychiatric attribution. The remaining choice is inappropriate because there is no vascular risk profile or food-fear pattern suggesting mesenteric ischemia here.",
    "id": 130
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 68-year-old man with known coronary artery disease and peripheral arterial disease describes dull abdominal pain starting about 20 minutes after meals, worsening over the next hour, then slowly fading. He has lost 18 pounds because he now avoids eating. Which diagnosis best fits this pattern?",
    "options": {
      "A": "Biliary colic from intermittent cystic duct obstruction by gallstones",
      "B": "Peptic ulcer disease with typical meal-related epigastric discomfort",
      "C": "Chronic mesenteric ischemia causing postprandial pain and food avoidance",
      "D": "Irritable bowel syndrome with a diarrhea-predominant symptom pattern"
    },
    "answer": "C",
    "explanation": "The described pattern - pain beginning 15 to 30 minutes after eating, peaking over the following hour, gradually resolving, combined with vascular risk factors, food fear, and profound weight loss - is the classic presentation of chronic mesenteric ischemia (intestinal angina). Peptic ulcer disease can be meal-related but does not typically cause this degree of food avoidance and dramatic weight loss. Biliary colic resolves within minutes to a few hours and is usually episodic rather than tied to systemic vascular disease. IBS is a functional diagnosis and does not explain this vascular risk profile or severe weight loss.",
    "id": 131
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 45-year-old woman has chronic, localized right lower quadrant abdominal pain. On exam, the tender point remains equally tender when she tenses her abdominal wall by lifting her head off the table. What does this finding most likely indicate?",
    "options": {
      "A": "Referred pain from occult chronic mesenteric ischemia",
      "B": "Visceral pain arising from underlying inflammatory bowel disease",
      "C": "Abdominal wall pain from myofascial pain or nerve entrapment syndrome",
      "D": "Functional pain consistent with irritable bowel syndrome alone"
    },
    "answer": "C",
    "explanation": "A positive Carnett's sign - tenderness that persists or increases when the abdominal wall is tensed - localizes the pain source to the abdominal wall itself, since a tensed rectus sheath should protect and reduce tenderness from a true visceral source. Visceral causes like IBD would produce a negative Carnett's sign, with tenderness decreasing on tensing. Mesenteric ischemia produces postprandial pain rather than a fixed tender point elicited by this maneuver. IBS is a diagnosis based on Rome IV symptom criteria, not on a positive Carnett's sign, which specifically points away from a functional visceral process.",
    "id": 132
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 34-year-old man with long-standing heavy alcohol use presents with recurrent epigastric pain radiating to the back, along with new greasy, foul-smelling stools and unintentional weight loss over several months. Which diagnosis is most consistent with this presentation?",
    "options": {
      "A": "Peptic ulcer disease from chronic NSAID use",
      "B": "Functional dyspepsia related to visceral hypersensitivity",
      "C": "Sphincter of Oddi dysfunction after prior cholecystectomy",
      "D": "Chronic pancreatitis with pain and evolving exocrine insufficiency"
    },
    "answer": "D",
    "explanation": "Chronic pancreatitis, most commonly due to long-standing alcohol use, classically causes recurrent epigastric pain radiating to the back with progressive exocrine insufficiency manifesting as steatorrhea and weight loss, matching this vignette closely. Functional dyspepsia does not produce steatorrhea or true weight loss, since functional disorders lack a structural mechanism for malabsorption. Sphincter of Oddi dysfunction is a diagnosis of exclusion typically considered after cholecystectomy, which is not mentioned here. Peptic ulcer disease from NSAIDs does not explain steatorrhea, and there is no NSAID history given.",
    "id": 133
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 61-year-old woman reports six months of vague epigastric discomfort, early satiety, poor appetite, and a 25-pound weight loss, with new mild scleral icterus on exam. Which underlying diagnosis should be most strongly suspected?",
    "options": {
      "A": "Irritable bowel syndrome with atypical upper abdominal symptoms",
      "B": "Functional dyspepsia with incidental unrelated weight loss",
      "C": "Pancreatic cancer presenting with vague pain and painless jaundice",
      "D": "Biliary colic from a gallstone lodged in the cystic duct"
    },
    "answer": "C",
    "explanation": "Vague epigastric or back pain lasting weeks to months with anorexia, early satiety, profound weight loss, and painless jaundice from a pancreatic head mass is the classic presentation of pancreatic cancer emphasized in the chapter, especially in a patient over 50. Functional dyspepsia and IBS are functional disorders that do not cause true weight loss or jaundice, making both distractors inconsistent with the red flags present. Biliary colic causes episodic postprandial pain resolving within hours, not progressive weight loss and painless jaundice over months.",
    "id": 134
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 30-year-old woman with presumed IBS reports that her lower abdominal pain worsens predictably around the time of menses and has recently become more constant. What is the most important next step in her evaluation?",
    "options": {
      "A": "Reassure her that cyclical pain confirms typical IBS symptomatology",
      "B": "Obtain a menstrual and gynecologic history to evaluate for endometriosis",
      "C": "Proceed directly to diagnostic laparoscopy without further history",
      "D": "Increase antispasmodic dosing since IBS symptoms are simply worsening"
    },
    "answer": "B",
    "explanation": "Endometriosis classically causes chronic pelvic pain with a cyclical menstrual component that can become non-cyclical over time, and it is frequently misdiagnosed as IBS because of overlapping symptoms, making a gynecologic history essential. Reassurance is wrong because cyclical pain tied to menses is not a typical IBS feature and should raise suspicion for a gynecologic cause instead. Proceeding straight to laparoscopy skips the basic history-taking step that should guide further workup. Simply escalating IBS therapy ignores the change in pattern and the menstrual association, both of which argue against a purely functional process.",
    "id": 135
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 52-year-old man with a documented anxiety disorder and a long psychiatric history presents with new chronic abdominal pain and unintentional weight loss. His clinician attributes this entirely to his anxiety without further workup. What is the main flaw in this reasoning?",
    "options": {
      "A": "Psychiatric history does not lower the pretest probability of organic disease",
      "B": "Anxiety disorders always present with abdominal pain as a core symptom",
      "C": "Weight loss is an expected and benign feature of chronic anxiety states",
      "D": "Red-flag screening is unnecessary once a psychiatric diagnosis is established"
    },
    "answer": "A",
    "explanation": "The chapter emphasizes that a psychiatric history creates a well-documented anchoring bias, but it does not actually change the pretest probability of organic GI disease, so the same red-flag screening and objective workup should still be applied. Anxiety disorders are not defined by abdominal pain as a core feature, making that option factually incorrect. Weight loss is explicitly identified as one of the most concerning red flags and is never an expected, benign feature of functional or psychiatric symptoms. Red-flag screening should never be skipped simply because a psychiatric label already exists in the chart.",
    "id": 136
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 40-year-old woman with a symptom pattern otherwise typical for IBS undergoes fecal calprotectin testing, which returns within the normal reference range. How should this result influence her management?",
    "options": {
      "A": "It confirms IBD is present and colonoscopy should be scheduled urgently",
      "B": "It lowers the probability of significant IBD and supports conservative management",
      "C": "It indicates active peptic ulcer disease requiring endoscopic biopsy",
      "D": "It has no bearing on management since calprotectin only detects malignancy"
    },
    "answer": "B",
    "explanation": "A normal fecal calprotectin substantially lowers the probability of clinically significant inflammatory bowel disease and supports proceeding with a functional diagnosis and conservative management, as described in the chapter's discussion of this gatekeeping test. It does not confirm IBD, since a normal result argues against rather than for that diagnosis, making the the choice “It confirms IBD is present and colonoscopy should be scheduled urgently” the opposite of correct. Calprotectin reflects neutrophil-mediated mucosal inflammation, not peptic ulcer disease specifically, so it cannot indicate that diagnosis. It is also not a malignancy marker, so the claim that it only detects cancer is inaccurate.",
    "id": 137
  },
  {
    "chapter": 14,
    "domain": "Gastroenterology",
    "question": "A 55-year-old man reports six weeks of dysphagia that started with solid foods and now also occurs with liquids, alongside vague chest discomfort. Which next step is most appropriate given this history?",
    "options": {
      "A": "Reassurance since dysphagia is common in functional GI disorders",
      "B": "Empiric trial of proton pump inhibitor therapy for four weeks",
      "C": "Upper endoscopy to evaluate for esophageal stricture or malignancy",
      "D": "Mesenteric CT angiography to assess for vascular insufficiency"
    },
    "answer": "C",
    "explanation": "Progressive dysphagia from solids to liquids is a red flag raising concern for esophageal stricture or malignancy and should prompt upper endoscopy rather than empiric therapy. An empiric PPI trial delays definitive evaluation of a red-flag symptom that requires direct visualization and biopsy. Dysphagia is not a typical feature of functional GI disorders, so reassurance would be inappropriate and potentially dangerous. Mesenteric CT angiography evaluates for vascular causes of postprandial abdominal pain, not for progressive dysphagia, which is an esophageal red flag.",
    "id": 138
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A 68-year-old diabetic man presents with nausea, vomiting, and vague epigastric discomfort but no chest pain. What is the most important next step?",
    "options": {
      "A": "Start an antiemetic because his symptoms suggest simple gastroenteritis",
      "B": "Obtain an ECG because inferior MI can present atypically with vomiting via vagal stimulation",
      "C": "Order abdominal ultrasound because his symptoms suggest biliary colic",
      "D": "Discharge with reassurance because he lacks classic chest pain"
    },
    "answer": "B",
    "explanation": "Inferior wall MI classically produces nausea and vomiting through vagal stimulation, sometimes with minimal or no chest pain, especially in older or diabetic patients, making this a classic diagnostic trap. An ECG should be obtained liberally in patients with vascular risk factors even without chest pain. Starting an antiemetic or assuming gastroenteritis ignores the vascular risk profile and the well-documented atypical presentation of inferior MI. Ordering an ultrasound for biliary colic is premature without RUQ pain or fatty food association, and discharge without an ECG risks missing a life-threatening cardiac event.",
    "id": 139
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A known diabetic patient develops vomiting during a documented viral gastroenteritis outbreak among close contacts. What is the key diagnostic pitfall to avoid here?",
    "options": {
      "A": "Attributing vomiting entirely to gastroenteritis without checking glucose and ketones",
      "B": "Ordering an unnecessary head CT for a clearly benign viral illness",
      "C": "Overtreating with aggressive intravenous antibiotics for presumed sepsis",
      "D": "Delaying discharge because of an atypical presentation for his age"
    },
    "answer": "A",
    "explanation": "An intercurrent illness like viral gastroenteritis can precipitate DKA in a diabetic patient, and the vomiting may reflect evolving ketoacidosis rather than merely the triggering illness, so glucose and ketones must be checked before labeling it simple gastroenteritis. Ordering a head CT is not indicated since there are no CNS red flags described. Empiric antibiotics for sepsis are not supported by this vignette, which describes a typical viral syndrome pattern. Delaying discharge for atypical age presentation misses the actual point, which is the masked metabolic derangement, not age-related atypia.",
    "id": 140
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A patient vomits poorly digested food that was eaten several hours earlier, with early satiety and postprandial bloating. Which mechanism best explains this pattern?",
    "options": {
      "A": "Vagally mediated vomiting from an evolving inferior myocardial infarction",
      "B": "Acute viral gastroenteritis causing self-limited vomiting and diarrhea",
      "C": "Raised intracranial pressure producing projectile, morning-predominant vomiting episodes",
      "D": "Delayed gastric emptying, as classically seen in longstanding diabetic gastroparesis"
    },
    "answer": "D",
    "explanation": "Delayed vomiting of recognizably undigested food hours after a meal, along with early satiety and bloating, is the hallmark of gastroparesis, a disorder of impaired gastric emptying classically seen in longstanding diabetes. Viral gastroenteritis typically causes acute vomiting with diarrhea and fever rather than delayed emesis of old food. Raised intracranial pressure classically causes projectile, morning-predominant vomiting without the meal-timing relationship described. Inferior MI produces vagally mediated vomiting unrelated to gastric emptying physiology or meal timing.",
    "id": 141
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "Which vomiting characteristic specifically indicates that an obstruction or dysfunction lies distal to the ampulla of Vater?",
    "options": {
      "A": "Projectile vomiting without preceding retching, suggesting raised intracranial pressure",
      "B": "Bilious vomiting, reflecting reflux of duodenal contents past the obstruction site",
      "C": "Vomiting immediately after meals, suggesting a more proximal gastric process",
      "D": "Feculent vomiting, indicating a distal small bowel or colonic obstruction"
    },
    "answer": "B",
    "explanation": "Bilious vomiting indicates reflux of duodenal contents, which by definition means the obstruction or dysfunction lies distal to the ampulla of Vater where bile enters the duodenum. Projectile vomiting without retching instead raises concern for increased intracranial pressure or pyloric obstruction, not ampullary localization. Vomiting immediately after meals suggests a proximal process like gastritis or gastric outlet obstruction, not ampullary location. Feculent vomiting indicates a much more distal obstruction with bacterial overgrowth, a different and more distal finding than simple bilious emesis.",
    "id": 142
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A pregnant woman at 10 weeks gestation has mild nausea and occasional vomiting without weight loss or dehydration. How should this be classified and managed?",
    "options": {
      "A": "Ordinary nausea and vomiting of pregnancy, managed with reassurance and dietary changes",
      "B": "Hyperemesis gravidarum, requiring immediate intravenous rehydration and antiemetics",
      "C": "Cyclical vomiting syndrome, requiring exclusion of structural and metabolic causes first",
      "D": "Cannabinoid hyperemesis syndrome, characterized by relief with hot showers or bathing"
    },
    "answer": "A",
    "explanation": "Ordinary nausea and vomiting of pregnancy is extremely common in the first trimester, peaks around weeks eight through twelve, and is generally mild without significant dehydration or weight loss, appropriately managed with reassurance and dietary modification. Hyperemesis gravidarum requires more severe features such as weight loss exceeding five percent of body weight, ketonuria, and dehydration, none of which are present here. Cyclical vomiting syndrome describes discrete stereotyped episodes with symptom-free intervals, unrelated to pregnancy timing. Cannabinoid hyperemesis syndrome is associated with chronic heavy cannabis use and hot shower relief, not pregnancy physiology.",
    "id": 143
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A patient with prior abdominal surgery presents with vomiting, distension, absent flatus, and high-pitched bowel sounds. What is the most appropriate next step?",
    "options": {
      "A": "Reassurance and observation given the self-limited nature of most vomiting",
      "B": "Empiric antiemetic therapy with outpatient follow-up in one week",
      "C": "Prompt abdominal imaging and surgical consultation for suspected bowel obstruction",
      "D": "Pregnancy testing and pelvic ultrasound to evaluate for gynecologic causes"
    },
    "answer": "C",
    "explanation": "Distension, absent flatus, high-pitched bowel sounds, and prior abdominal surgery are classic signs of bowel obstruction, which requires prompt imaging and surgical consultation because untreated obstruction can progress to strangulation, ischemia, and perforation. Empiric antiemetics with delayed follow-up ignores a surgical emergency requiring urgent evaluation. Reassurance and observation are inappropriate given clear red-flag obstructive findings. Pregnancy testing and pelvic ultrasound are not the priority here since the presentation points specifically toward mechanical bowel obstruction rather than a gynecologic process.",
    "id": 144
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "Why should a pregnancy test be obtained essentially reflexively in any woman of reproductive age presenting with nausea and vomiting?",
    "options": {
      "A": "Because a positive result always confirms hyperemesis gravidarum as the diagnosis",
      "B": "Because pregnancy is the only cause of vomiting that requires laboratory confirmation",
      "C": "Because missing pregnancy-related causes, including atypical ectopic pregnancy, carries severe consequences",
      "D": "Because contraceptive use reliably excludes the need for pregnancy testing"
    },
    "answer": "C",
    "explanation": "A pregnancy test is low-cost and high-yield, and the consequences of missing a pregnancy-related cause, including an atypically presenting ectopic pregnancy, are severe enough to justify routine testing regardless of stated contraceptive use. It is not the only cause requiring lab confirmation, since diabetic, metabolic, and cardiac causes also require targeted labs like glucose and ECG. A positive pregnancy test alone does not confirm hyperemesis gravidarum, which requires additional features like significant weight loss and dehydration. Contraceptive use does not reliably exclude pregnancy and should not change the decision to test.",
    "id": 145
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A patient with chronic recurrent vomiting has had mechanical obstruction excluded by endoscopy. What is the appropriate next diagnostic step to evaluate for gastroparesis?",
    "options": {
      "A": "An empiric trial of antiemetics as a substitute for further diagnostic workup",
      "B": "A gastric emptying study using scintigraphic measurement of solid-phase emptying",
      "C": "Immediate psychiatric referral for suspected eating disorder without further testing",
      "D": "Repeat upper endoscopy performed weekly until symptoms resolve completely"
    },
    "answer": "B",
    "explanation": "Once mechanical obstruction has been excluded, a gastric emptying study, typically scintigraphic measurement of solid-phase emptying, is the appropriate confirmatory test for suspected gastroparesis. An empiric antiemetic trial does not confirm a diagnosis and risks missing a treatable structural or metabolic cause since symptomatic improvement does not equal diagnostic clarity. Immediate psychiatric referral skips the systematic exclusion of organic causes that should precede consideration of psychiatric contributors. Repeat weekly endoscopy is not a standard or logical next step once obstruction has already been reasonably excluded.",
    "id": 146
  },
  {
    "chapter": 15,
    "domain": "Gastroenterology",
    "question": "A patient presents with vomiting, abdominal pain, hypotension, and hyponatremia shortly after abruptly stopping long-term steroid therapy. Which diagnosis should be strongly considered?",
    "options": {
      "A": "Vestibular neuritis causing vertigo-associated nausea and vomiting symptoms",
      "B": "Acute cholecystitis triggered by a recent fatty meal",
      "C": "Diabetic ketoacidosis from an unrelated intercurrent viral illness",
      "D": "Acute adrenal insufficiency precipitated by abrupt steroid withdrawal"
    },
    "answer": "D",
    "explanation": "Acute adrenal insufficiency can present with vomiting, abdominal pain, hypotension, and hyponatremia, and should be specifically considered in patients who abruptly stop chronic steroids, as described here. Acute cholecystitis typically presents with right upper quadrant pain after fatty meals rather than hypotension and hyponatremia from steroid withdrawal. DKA is associated with hyperglycemia and ketosis rather than the steroid-withdrawal context and hyponatremia described. Vestibular neuritis produces nausea tied to vertigo and worsened by head movement, not the endocrine and hemodynamic picture described here.",
    "id": 147
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 6-year-old develops bloody diarrhea three days after a family barbecue with undercooked ground beef. Stool studies are pending. Which management step is most appropriate right now?",
    "options": {
      "A": "Start loperamide promptly to reduce stool frequency and fluid losses",
      "B": "Give supportive hydration and monitor renal function while avoiding antimotility drugs and antibiotics",
      "C": "Begin empiric ciprofloxacin while awaiting stool culture results",
      "D": "Administer oral rehydration plus a single dose of azithromycin today"
    },
    "answer": "B",
    "explanation": "Bloody diarrhea after undercooked beef exposure suggests Shiga-toxin producing E. coli, and both antimotility agents and antibiotics are associated with increased risk of precipitating hemolytic uremic syndrome. The correct approach is supportive care with hydration and close monitoring of renal and hematologic parameters while confirmatory testing is pending. Loperamide (A) slows toxin clearance from the gut. Empiric ciprofloxacin (B) and azithromycin (D) may increase toxin release from lysing bacteria, raising HUS risk.",
    "id": 148
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 34-year-old man develops watery, non-bloody, foul-smelling diarrhea with bloating two weeks after a camping trip using untreated stream water. Which organism best fits this presentation?",
    "options": {
      "A": "Giardia lamblia acquired from untreated water exposure",
      "B": "Campylobacter jejuni following poultry consumption",
      "C": "Shigella from person-to-person transmission",
      "D": "Shiga-toxin producing E. coli from ground beef"
    },
    "answer": "A",
    "explanation": "Giardia lamblia classically follows exposure to untreated water sources such as streams during camping and produces greasy, foul-smelling, non-bloody diarrhea with bloating rather than dysentery. Campylobacter (B) follows poultry exposure and often causes bloody stools. Shigella (C) causes small-volume bloody, mucoid stools with tenesmus. STEC (D) is linked to ground beef and bloody diarrhea with HUS risk, not a bloating picture.",
    "id": 149
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 45-year-old woman has chronic watery diarrhea that persists even when she fasts for 48 hours under observation. This pattern most strongly supports which underlying mechanism?",
    "options": {
      "A": "Osmotic diarrhea from unabsorbed lactose in the diet",
      "B": "Secretory diarrhea from active intestinal ion and fluid secretion",
      "C": "Motility-related diarrhea from irritable bowel syndrome",
      "D": "Malabsorptive diarrhea from exocrine pancreatic insufficiency"
    },
    "answer": "B",
    "explanation": "Secretory diarrhea persists despite fasting because it results from active epithelial ion and fluid secretion or a circulating secretagogue rather than an ingested osmotic solute. Osmotic diarrhea (A) characteristically improves with fasting since the offending solute is no longer ingested. IBS-D (C) is a functional motility disorder without this specific fasting response emphasized. Pancreatic insufficiency (D) causes steatorrhea from fat malabsorption, not a fasting-independent secretory pattern.",
    "id": 150
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 60-year-old woman on a proton pump inhibitor has chronic watery, non-bloody diarrhea. Colonoscopy shows a grossly normal-appearing colon. What is the best next diagnostic step?",
    "options": {
      "A": "Repeat colonoscopy since the first exam missed a visible lesion",
      "B": "Reassure the patient that a normal colonoscopy excludes organic disease",
      "C": "Proceed directly to a hydrogen breath test for bacterial overgrowth",
      "D": "Order random colonic biopsies to evaluate for microscopic colitis"
    },
    "answer": "D",
    "explanation": "Microscopic colitis produces a grossly normal-appearing mucosa, so diagnosis requires random biopsies showing a thickened collagen band or increased intraepithelial lymphocytes; this is especially relevant given PPI use, a recognized association. Repeating colonoscopy (A) would not help without biopsies. A breath test (C) is reasonable only after microscopic colitis and other findings are excluded. Reassurance (D) risks missing a readily treatable diagnosis since gross appearance is normal in this condition.",
    "id": 151
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 50-year-old man with chronic diarrhea reports symptoms that reliably wake him from sleep, along with unintentional weight loss over three months. Which conclusion is most appropriate?",
    "options": {
      "A": "This presentation is classic for irritable bowel syndrome and needs no further workup",
      "B": "A trial of an antispasmodic is sufficient before considering further testing",
      "C": "Reassurance is appropriate because IBS commonly causes nocturnal awakening",
      "D": "Nocturnal symptoms and weight loss favor an organic cause requiring structural evaluation"
    },
    "answer": "D",
    "explanation": "Nocturnal diarrhea and weight loss are red flags that argue against a functional diagnosis like IBS, which classically spares sleep, and should prompt structural workup for inflammation, malabsorption, or malignancy. Labeling this as classic IBS (A) or offering reassurance (C) risks missing IBD, celiac disease, or malignancy. An empiric antispasmodic trial (D) delays necessary evaluation given these red flags.",
    "id": 152
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A patient with chronic diarrhea has a positive fecal calprotectin. According to the tiered diagnostic approach for chronic diarrhea, what does this finding primarily help distinguish?",
    "options": {
      "A": "Inflammatory processes such as IBD from functional disorders such as IBS-D",
      "B": "Osmotic diarrhea from secretory diarrhea using the fasting response",
      "C": "Celiac disease from selective IgA deficiency using serology alone",
      "D": "Bile acid diarrhea from small intestinal bacterial overgrowth directly"
    },
    "answer": "A",
    "explanation": "Fecal calprotectin is a marker of intestinal inflammation used to distinguish inflammatory conditions like IBD from functional disorders such as IBS-D. The fasting response (B) is a separate bedside maneuver, not a stool inflammatory marker. Celiac serology (C) and specialized bile acid or breath testing (D) are distinct tests targeting different mechanisms entirely.",
    "id": 153
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A woman with advanced HIV and a very low CD4 count develops bloody diarrhea, abdominal pain, and systemic symptoms. Stool studies are unrevealing. Which diagnostic step is most appropriate?",
    "options": {
      "A": "Pursue colonoscopy with biopsy to evaluate for cytomegalovirus colitis",
      "B": "Repeat routine stool culture since results were likely falsely negative",
      "C": "Start empiric loperamide since stool testing was already negative",
      "D": "Defer further testing since most HIV-related diarrhea resolves spontaneously"
    },
    "answer": "A",
    "explanation": "Cytomegalovirus colitis is an important cause of bloody diarrhea in advanced immunosuppression, and its diagnosis requires colonoscopy with biopsy showing characteristic viral inclusions since stool studies alone will not detect it. Repeating routine culture (A) will not identify CMV. Empiric loperamide (C) does not address the underlying opportunistic infection. Deferring testing (D) is inappropriate given the higher risk of severe disease in immunocompromised hosts.",
    "id": 154
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A 55-year-old man with a history of ileal resection for Crohn disease develops chronic watery diarrhea. Colonoscopy and standard stool studies are unrevealing. Which underrecognized diagnosis should be considered next?",
    "options": {
      "A": "New-onset ulcerative colitis presenting with a normal-appearing mucosa",
      "B": "Bile acid diarrhea from disrupted enterohepatic circulation after ileal resection",
      "C": "Viral gastroenteritis persisting beyond the typical self-limited course",
      "D": "Traveler's diarrhea from enterotoxigenic E. coli acquired locally"
    },
    "answer": "B",
    "explanation": "Bile acid diarrhea often follows ileal resection, which disrupts enterohepatic bile acid reabsorption, and evades detection by colonoscopy or routine stool studies, requiring specific testing or an empiric bile acid sequestrant trial. Ulcerative colitis (B) is not typically invisible on colonoscopy in this way. Viral gastroenteritis (C) is self-limited and would not persist chronically. Traveler's diarrhea (D) is an acute infectious process unrelated to this chronic post-surgical picture.",
    "id": 155
  },
  {
    "chapter": 16,
    "domain": "Gastroenterology",
    "question": "A patient presents with profound watery diarrhea, hypokalemia, and achlorhydria, with imaging suggesting a pancreatic neuroendocrine tumor. Which diagnosis best explains this triad?",
    "options": {
      "A": "VIPoma secreting vasoactive intestinal peptide into the circulation",
      "B": "Carcinoid syndrome from hepatic metastases secreting serotonin",
      "C": "Chronic pancreatitis causing exocrine pancreatic insufficiency",
      "D": "Small intestinal bacterial overgrowth causing bile acid deconjugation"
    },
    "answer": "A",
    "explanation": "VIPoma classically produces profound watery diarrhea accompanied by hypokalemia and achlorhydria due to circulating vasoactive intestinal peptide. Carcinoid syndrome (B) typically presents with flushing and diarrhea from serotonin, usually with hepatic metastases, but not this specific triad. Chronic pancreatitis (C) causes steatorrhea from fat malabsorption rather than a secretory hypokalemic picture. SIBO (D) causes malabsorption through bacterial bile acid deconjugation, not this endocrine-mediated syndrome.",
    "id": 156
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 34-year-old woman reports infrequent bowel movements and hard stools for years. Colonic transit testing is normal, and she has prominent visceral hypersensitivity with IBS features. Which functional subtype best fits this presentation?",
    "options": {
      "A": "Normal-transit constipation with heightened visceral sensitivity rather than true motility defect",
      "B": "Slow-transit constipation from impaired colonic smooth muscle contractility",
      "C": "Defecatory disorder from failure of puborectalis relaxation during defecation",
      "D": "Secondary constipation from an undiagnosed structural colonic stricture"
    },
    "answer": "A",
    "explanation": "Normal-transit constipation is the most common subtype and features objectively normal transit with symptomatic straining or hard stools, often overlapping with IBS and heightened visceral sensitivity, exactly as described. Slow-transit constipation is wrong because transit time is genuinely delayed, which contradicts the normal transit study here. Defecatory disorder is wrong because it involves failed pelvic floor coordination, not sensory amplification of normal transit. Secondary structural constipation is wrong because no red flags or structural findings are mentioned in this vignette.",
    "id": 157
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 58-year-old man on chronic opioid therapy for back pain develops constipation. He is started on increased dietary fiber, but his bloating and sense of incomplete evacuation worsen. What best explains this response?",
    "options": {
      "A": "Fiber supplementation directly reduces mu-opioid receptor activation in the enteric nervous system",
      "B": "Fiber increases stool bulk against reduced motility and heightened sphincter tone in opioid-induced constipation",
      "C": "Fiber worsens hypothyroid-related slowing of colonic smooth muscle metabolic activity",
      "D": "Fiber precipitates paradoxical puborectalis contraction during attempted defecation maneuvers"
    },
    "answer": "B",
    "explanation": "Opioid-induced constipation involves reduced propulsive motility and increased sphincter tone, so adding bulk via fiber can worsen bloating and obstructive sensation without aiding evacuation. Fiber has no pharmacologic effect on mu-opioid receptors, so the choice “Fiber supplementation directly reduces mu-opioid receptor activation in the enteric nervous system” is incorrect. There is no indication of hypothyroidism in this vignette, making the choice “Fiber worsens hypothyroid-related slowing of colonic smooth muscle metabolic activity” irrelevant. Fiber does not cause paradoxical puborectalis contraction, which is a pelvic floor examination finding unrelated to fiber intake.",
    "id": 158
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 63-year-old woman presents with new constipation, a few episodes of blood-streaked stool, and five pounds of unintentional weight loss over two months. Visible hemorrhoids are noted on exam. What is the most appropriate next step?",
    "options": {
      "A": "Order thyroid-stimulating hormone and calcium levels before considering any endoscopic evaluation",
      "B": "Reassure the patient that hemorrhoids fully explain the bleeding and recommend fiber alone",
      "C": "Start an empiric osmotic laxative trial and reassess symptoms in several weeks",
      "D": "Refer urgently for colonoscopy given the combined red-flag features rather than attributing bleeding to hemorrhoids"
    },
    "answer": "D",
    "explanation": "New-onset constipation after age 50, rectal bleeding, and unintentional weight loss are cumulative red flags that substantially raise pretest probability of malignancy and warrant urgent colonoscopy rather than routine workup. Attributing bleeding solely to hemorrhoids is wrong because a benign anorectal source does not exclude a proximal neoplasm. An empiric laxative trial is inappropriate because red flags mandate structural evaluation before a functional diagnosis is accepted. Metabolic labs alone are insufficient since they do not address the need to exclude a structural or neoplastic cause here.",
    "id": 159
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "During a rectal exam, a patient is asked to strain as if defecating. The examiner feels the puborectalis tighten around the finger rather than relax, with no perineal descent. Which diagnosis does this bedside finding suggest?",
    "options": {
      "A": "Hypothyroidism causing generalized reduction in smooth muscle metabolic activity",
      "B": "Slow-transit constipation from impaired enteric neural signaling in the colon",
      "C": "A defecatory disorder from paradoxical pelvic floor muscle contraction during attempted evacuation",
      "D": "Opioid-induced constipation from direct mu-receptor activation in the enteric nervous system"
    },
    "answer": "C",
    "explanation": "Paradoxical puborectalis contraction with absent perineal descent during straining is the classic bedside sign of a defecatory disorder, reflecting failed coordinated pelvic floor relaxation. Slow-transit constipation is a colonic propulsive problem and would not produce this specific anal sphincter finding. Hypothyroidism causes generalized motility slowing but has no described effect on puborectalis coordination during straining. Opioid-induced constipation results from receptor-mediated motility and tone changes, not a learned or coordination-based paradoxical contraction pattern.",
    "id": 160
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 45-year-old man has typical long-standing constipation, no red flags, and a normal abdominal and rectal exam. According to the chapter's diagnostic pathway, what is the most appropriate initial approach?",
    "options": {
      "A": "Begin empiric fiber and an osmotic laxative trial with planned reassessment before further testing",
      "B": "Proceed directly to colonoscopy to exclude an occult colorectal malignancy first",
      "C": "Order anorectal manometry and balloon expulsion testing to define the subtype immediately",
      "D": "Obtain thyroid-stimulating hormone, calcium, and glucose testing before any treatment trial"
    },
    "answer": "A",
    "explanation": "In low-risk patients with typical functional symptoms, no red flags, and a normal exam, guidelines support an empiric trial of fiber and an osmotic laxative before pursuing labs or procedures. Colonoscopy is reserved for red flags, screening gaps, or treatment failure, none of which apply here. Specialized motility and pelvic floor testing are reserved for refractory cases after first-line therapy fails. Routine metabolic labs are not required upfront when the presentation is straightforwardly functional and low risk.",
    "id": 161
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A patient with constipation reports needing to press on the perineum with a finger to complete defecation, along with a sense that stool remains in the rectum despite normal urge. Which management strategy is most appropriate once secondary causes are excluded?",
    "options": {
      "A": "Increase dietary fiber intake substantially to bulk and soften the stool further",
      "B": "Escalate stimulant laxative doses progressively until symptoms fully resolve",
      "C": "Initiate levothyroxine empirically to address possible occult hypothyroidism",
      "D": "Refer for pelvic floor biofeedback therapy to retrain coordinated puborectalis relaxation"
    },
    "answer": "D",
    "explanation": "Digital pressure and a sense of incomplete evacuation despite normal urge point to a defecatory disorder, which is treated primarily with pelvic floor biofeedback rather than pharmacologic escalation. Escalating laxatives is the classic bedside error described in the chapter, since defecatory disorders do not respond well to laxative therapy alone. Empiric thyroid treatment is inappropriate without confirmed hypothyroidism and does not address a pelvic floor coordination problem. Increasing fiber further may worsen incomplete evacuation and straining in this mechanical outlet problem.",
    "id": 162
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 70-year-old man presents with acute severe constipation, abdominal distension, vomiting, and inability to pass flatus. What is the most appropriate immediate action?",
    "options": {
      "A": "Obtain urgent imaging to evaluate for bowel obstruction rather than trialing oral laxatives",
      "B": "Start a high-dose osmotic laxative regimen to relieve the acute fecal burden quickly",
      "C": "Begin empiric pelvic floor biofeedback therapy for a suspected defecatory disorder",
      "D": "Schedule an outpatient colonic transit study to characterize the constipation subtype"
    },
    "answer": "A",
    "explanation": "Acute severe constipation with distension, vomiting, and obstipation is a distinct picture from chronic functional constipation and warrants urgent imaging to evaluate for mechanical bowel obstruction. Laxatives are contraindicated in this setting because they can precipitate perforation in true mechanical obstruction. Biofeedback therapy addresses chronic defecatory disorders and has no role in an acute obstructive presentation. Outpatient motility testing is far too delayed and is reserved for chronic refractory cases, not an acute surgical concern.",
    "id": 163
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A 68-year-old man with tremor and gait changes reports constipation that began several years before his motor symptoms were diagnosed. Which mechanism best accounts for this temporal pattern?",
    "options": {
      "A": "Diabetic autonomic neuropathy damaging nerves that coordinate colonic motility over years",
      "B": "Hypercalcemia from an undiagnosed parathyroid tumor impairing smooth muscle contractility",
      "C": "Enteric neuronal degeneration in Parkinson's disease often precedes central motor manifestations",
      "D": "Chronic anticholinergic medication use slowing colonic transit through muscarinic blockade"
    },
    "answer": "C",
    "explanation": "Parkinson's disease is strongly associated with constipation that frequently precedes the motor diagnosis by years, reflecting enteric neuronal degeneration paralleling central nervous system pathology, matching this vignette's timeline and tremor/gait findings. Hypercalcemia is not suggested here since no bone pain, kidney stones, or psychiatric symptoms are described. Diabetic autonomic neuropathy typically occurs with long-standing, poorly controlled diabetes, which is not mentioned. Anticholinergic medication use is not indicated in this history, and the tremor and gait findings point specifically toward a neurodegenerative process.",
    "id": 164
  },
  {
    "chapter": 17,
    "domain": "Gastroenterology",
    "question": "A patient with chronic constipation has failed an adequate trial of fiber and osmotic laxatives. No red flags are present, and secondary causes have been reconsidered and excluded. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Begin empiric biofeedback therapy without further testing to save time and cost",
      "B": "Repeat the same osmotic laxative trial at a higher dose for another extended period",
      "C": "Proceed to colonoscopy as the next step to characterize the functional subtype further",
      "D": "Pursue colonic transit study, anorectal manometry, and balloon expulsion testing to define subtype"
    },
    "answer": "D",
    "explanation": "After first-line therapy fails and secondary causes are reconsidered, specialized motility and pelvic floor testing is the appropriate next step to distinguish slow-transit constipation from a defecatory disorder, since these require different treatments. Simply repeating the same laxative dose reflects the reflexive escalation error the chapter warns against. Colonoscopy excludes structural disease but does not characterize functional subtype, so it is not the tool needed here. Empiric biofeedback without testing risks mismatched treatment if the true problem is slow-transit disease rather than a defecatory disorder.",
    "id": 165
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 58-year-old man with cirrhosis and ascites presents with hematemesis and a heart rate of 118. Before endoscopy can be arranged, which management approach is most appropriate?",
    "options": {
      "A": "Delay all pharmacologic therapy until endoscopy confirms varices",
      "B": "Treat as variceal bleeding with vasoactive drugs and antibiotics now",
      "C": "Give NSAIDs empirically because ulcer disease is more common",
      "D": "Observe without treatment because vitals may still normalize"
    },
    "answer": "B",
    "explanation": "Any patient with known or suspected cirrhosis presenting with GI bleeding should be presumed to have variceal hemorrhage until endoscopy proves otherwise, since vasoactive medications and antibiotic prophylaxis need to begin before confirmation to reduce mortality. One of the other choices forfeits the benefit of early intervention by waiting for a diagnosis that specific therapy should precede. Another choice is wrong and dangerous, since NSAIDs worsen mucosal bleeding risk rather than treat it. The remaining choice ignores that tachycardia already signals significant hemodynamic compromise requiring active intervention.",
    "id": 166
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 45-year-old man vomits several times after heavy alcohol intake, with the last two episodes containing streaks of bright red blood. He is hemodynamically stable. What is the most likely diagnosis?",
    "options": {
      "A": "Gastric malignancy presenting with dysphagia and weight loss",
      "B": "Ruptured esophageal varix from underlying portal hypertension",
      "C": "Dieulafoy lesion causing recurrent brisk arterial hemorrhage",
      "D": "Mallory-Weiss tear from forceful retching at the gastroesophageal junction"
    },
    "answer": "D",
    "explanation": "The classic history of initially non-bloody vomiting that becomes streaked with blood after forceful retching, especially with alcohol use, describes a Mallory-Weiss tear, a mechanical mucosal laceration rather than a primary disease process. Esophageal varices typically cause massive, rapid bleeding rather than blood-streaked emesis and usually occur with known cirrhosis. Dieulafoy lesions cause brisk, recurrent bleeding from an unremarkable-appearing mucosa, not a retching-triggered tear. Gastric malignancy would more typically present with occult or gradual bleeding alongside weight loss or early satiety, not acute post-retching hematemesis.",
    "id": 167
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "An 80-year-old woman on hemodialysis presents with intermittent, low-volume hematochezia. Colonoscopy reveals dilated, thin-walled vessels in the cecum. Which additional finding would most support the suspected diagnosis?",
    "options": {
      "A": "Longitudinal mucosal tear at the gastroesophageal junction",
      "B": "Recent colonoscopic polyp resection performed two weeks prior",
      "C": "Aortic stenosis with acquired von Willebrand factor deficiency",
      "D": "Elevated hepatic venous pressure gradient from cirrhosis"
    },
    "answer": "C",
    "explanation": "Angiodysplasia is associated with chronic kidney disease and with aortic stenosis, known as Heyde syndrome, in which shear stress across the stenotic valve causes acquired von Willebrand factor deficiency that promotes bleeding from these fragile vessels. Post-polypectomy bleeding is a distinct, temporally related complication of colonoscopic resection, not a chronic vascular lesion. A mucosal tear at the gastroesophageal junction describes a Mallory-Weiss tear, an unrelated upper GI process. An elevated hepatic venous pressure gradient reflects portal hypertension and varices, not colonic angiodysplasia.",
    "id": 168
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 62-year-old man presents with painless, large-volume bright red blood per rectum. He is hemodynamically stable, and diverticular bleeding is suspected. What is the most appropriate next step in management?",
    "options": {
      "A": "Attribute the bleeding to hemorrhoids without further evaluation",
      "B": "Perform immediate exploratory laparotomy to identify the bleeding site",
      "C": "Proceed with colonoscopy once bowel preparation becomes feasible",
      "D": "Discharge home since diverticular bleeding always resolves without workup"
    },
    "answer": "C",
    "explanation": "Diverticular bleeding is the most common cause of overt lower GI bleeding and is classically painless and large-volume; colonoscopy after bowel preparation both confirms the diagnosis and allows therapeutic intervention. Laparotomy is not the initial step for a stable patient when endoscopic evaluation and localization are feasible. Attributing significant bleeding to hemorrhoids without exclusion of more serious causes is explicitly discouraged, since hemorrhoidal bleeding is a diagnosis of exclusion. Discharge without evaluation ignores that colorectal malignancy shares this demographic and must be excluded even after bleeding stops.",
    "id": 169
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 70-year-old woman presents with black, tarry, foul-smelling stools. Which statement about this stool finding is most accurate?",
    "options": {
      "A": "Melena most reliably indicates an upper or proximal GI source of bleeding",
      "B": "Melena confirms a lower GI source because transit time is long",
      "C": "Melena always indicates diverticular bleeding from the right colon",
      "D": "Melena rules out any upper GI bleeding source because bacteria degrade blood"
    },
    "answer": "A",
    "explanation": "Melena results from hemoglobin degradation by gut bacteria and gastric acid during prolonged transit, and it most reliably indicates an upper or proximal source, though rarely a slow right-colon bleed can mimic this. One of the other choices incorrectly reverses the logic, since prolonged transit favors an upper rather than lower source. Another choice is incorrect because melena is not specific to diverticular disease, which classically causes hematochezia. The remaining choice is wrong because melena is actually more suggestive of an upper source, not a reason to exclude one.",
    "id": 170
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 35-year-old woman on warfarin for a mechanical mitral valve develops melena from an endoscopically controlled bleeding ulcer. How should her anticoagulation be managed?",
    "options": {
      "A": "Defer entirely to the patient's preference without specialist input",
      "B": "Stop anticoagulation permanently since any GI bleeding contraindicates it forever",
      "C": "Continue full-dose anticoagulation unchanged regardless of ongoing bleeding severity",
      "D": "Weigh valve thrombosis risk carefully since prolonged interruption is dangerous"
    },
    "answer": "D",
    "explanation": "Mechanical mitral valves carry a substantial thrombosis and stroke risk if anticoagulation is withheld for more than a brief period, so management requires individualized, multidisciplinary weighing of thrombotic versus hemorrhagic risk rather than a fixed rule. Permanently stopping anticoagulation ignores the ongoing high thrombotic risk from the valve itself. Continuing unchanged ignores the bleeding risk and the fact that the ulcer has already been endoscopically controlled. Deferring solely to patient preference neglects the need for gastroenterology and cardiology input in this genuinely difficult, case-by-case decision.",
    "id": 171
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 66-year-old man presents with hematemesis. Labs show BUN markedly elevated relative to creatinine, without significant renal impairment. What does this finding suggest?",
    "options": {
      "A": "A lower GI bleeding source from ongoing colonic vascular ectasia",
      "B": "An upper GI bleeding source due to protein absorption and volume depletion",
      "C": "Underlying chronic kidney disease unrelated to the current bleeding episode",
      "D": "A falsely elevated result requiring no further clinical interpretation"
    },
    "answer": "B",
    "explanation": "Digested blood in the small bowel is absorbed as protein and metabolized to urea, and combined with prerenal volume depletion from hemorrhage, this raises BUN disproportionately to creatinine, a recognized bedside clue for an upper GI source. A lower GI source would not preferentially elevate BUN through this same protein absorption mechanism. Chronic kidney disease would typically raise creatinine proportionally rather than causing an isolated disproportionate BUN rise. Dismissing the finding ignores its established diagnostic value as an early localizing clue before endoscopy.",
    "id": 172
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 55-year-old woman is found to have iron-deficiency anemia on routine labs, with no history of visible blood in stool or emesis. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Empiric iron supplementation alone without further diagnostic evaluation",
      "B": "Capsule endoscopy immediately, bypassing standard endoscopic evaluation",
      "C": "Bidirectional endoscopy with upper endoscopy and colonoscopy together",
      "D": "CT angiography to localize a presumed actively bleeding vessel"
    },
    "answer": "C",
    "explanation": "Occult bleeding presenting as iron-deficiency anemia in an adult, particularly over age 50, warrants bidirectional endoscopy since either tract can be responsible and examining both maximizes diagnostic yield. Capsule endoscopy is reserved for cases where both upper endoscopy and colonoscopy are unrevealing, not as a first step. Empiric supplementation without evaluation risks missing a treatable or malignant source such as colorectal neoplasia. CT angiography requires a higher rate of active bleeding to detect and is not the appropriate initial test for occult, non-active bleeding.",
    "id": 173
  },
  {
    "chapter": 18,
    "domain": "Gastroenterology",
    "question": "A 3-year-old boy presents with painless, large-volume lower GI bleeding without abdominal pain. Which condition should be specifically considered in this age group?",
    "options": {
      "A": "Meckel's diverticulum with ectopic gastric mucosa ulcerating adjacent tissue",
      "B": "Diverticular bleeding from a penetrating vasa recta artery",
      "C": "Ischemic colitis from watershed hypoperfusion after vascular disease",
      "D": "Angiodysplasia related to chronic kidney disease and aortic stenosis"
    },
    "answer": "A",
    "explanation": "Meckel's diverticulum, a congenital remnant that may contain ectopic gastric mucosa, should be specifically considered in children and younger adults with painless lower GI bleeding, since acid secretion from ectopic mucosa can ulcerate adjacent ileal tissue. Diverticular bleeding and angiodysplasia are typically diseases of older adults, not young children. Ischemic colitis occurs in older patients with vascular disease or recent hypotension, a demographic that does not fit a healthy 3-year-old.",
    "id": 174
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 68-year-old man presents with three weeks of progressive jaundice and 15-pound weight loss but no abdominal pain. Exam reveals a palpably enlarged, non-tender gallbladder. Which finding best supports a malignant rather than calculous cause of his obstruction?",
    "options": {
      "A": "Positive antimitochondrial antibody, because it indicates autoimmune small-duct disease",
      "B": "Charcot's triad, because fever and pain indicate an infected, obstructed biliary system",
      "C": "Elevated AST-to-ALT ratio, because alcoholic injury classically exceeds two to one",
      "D": "Courvoisier's sign, because a stone-scarred gallbladder usually cannot distend under pressure"
    },
    "answer": "D",
    "explanation": "Courvoisier's sign, a palpably enlarged nontender gallbladder, occurs because chronic stone disease scars and fixes the gallbladder so it cannot distend, whereas a previously normal gallbladder obstructed by a slow-growing tumor can distend, supporting malignancy. Charcot's triad instead suggests ascending cholangitis, an infectious emergency, not painless malignant obstruction. An AST/ALT ratio over 2:1 is a hepatocellular marker of alcoholic hepatitis, unrelated to painless obstructive jaundice. Antimitochondrial antibody points to primary biliary cholangitis, an intrahepatic cholestatic disease, not a mass lesion causing extrahepatic obstruction.",
    "id": 175
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 45-year-old woman has a routine metabolic panel showing mildly elevated total bilirubin, discovered incidentally during a stressful illness. She is asymptomatic with no prior liver history. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Fractionate the bilirubin and check reticulocytes, haptoglobin, and transaminases",
      "B": "Order right upper quadrant ultrasound to evaluate for gallstones",
      "C": "Refer immediately to hepatology for consideration of liver biopsy",
      "D": "Obtain MRCP to assess for biliary strictures or ductal dilation"
    },
    "answer": "A",
    "explanation": "The correct first step in any jaundiced or incidentally hyperbilirubinemic patient is fractionating bilirubin along with a basic hemolysis panel and liver enzymes, since this determines whether the process is unconjugated, as in Gilbert syndrome, before imaging is pursued. Ultrasound is reserved for a confirmed cholestatic pattern, not an unfractionated result. Hepatology referral or biopsy is premature and can cause unnecessary anxiety before basic labs establish the mechanism. MRCP is a second-line anatomic study for suspected extrahepatic obstruction, not an initial screening test.",
    "id": 176
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 52-year-old man with cardiac arrest and successful resuscitation develops transaminases in the thousands within 24 hours, then rapidly normalizes over the following days as hemodynamics stabilize. Which process best explains this pattern?",
    "options": {
      "A": "Primary sclerosing cholangitis, because ductal fibrosis produces progressive cholestatic injury",
      "B": "Ischemic hepatitis, because hypotension causes rapid hepatocyte injury that resolves with reperfusion",
      "C": "Autoimmune hepatitis, because circulating autoantibodies attack hepatocytes over weeks",
      "D": "Choledocholithiasis, because an impacted stone obstructs the distal common bile duct"
    },
    "answer": "B",
    "explanation": "Ischemic hepatitis, or shock liver, produces a strikingly rapid and severe transaminase rise after a hypotensive or hypoxic insult, which resolves quickly once perfusion is restored, matching this vignette precisely. Primary sclerosing cholangitis is a slowly progressive cholestatic disease linked to ulcerative colitis, not an acute reperfusion event. Autoimmune hepatitis develops over a more indolent course tied to autoantibodies, not sudden hypotension. Choledocholithiasis produces an obstructive, cholestatic enzyme pattern rather than the massive transaminase spike described here.",
    "id": 177
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 34-year-old woman at 30 weeks gestation reports intense pruritus of her palms and soles that worsens at night, preceding any visible jaundice by two weeks. Labs show elevated bile acids and a cholestatic pattern without hypertension. What is the most likely diagnosis?",
    "options": {
      "A": "Ascending cholangitis, because obstructed infected bile produces fever and severe pruritus",
      "B": "HELLP syndrome, because hemolysis and low platelets cause pruritus and jaundice",
      "C": "Acute fatty liver of pregnancy, because hepatocyte failure produces coagulopathy and hypoglycemia",
      "D": "Intrahepatic cholestasis of pregnancy, because bile acid elevation precedes visible jaundice"
    },
    "answer": "D",
    "explanation": "Intrahepatic cholestasis of pregnancy classically presents in the second or third trimester with pruritus of the palms and soles preceding jaundice, elevated bile acids, and a cholestatic pattern, without the systemic findings described here. HELLP syndrome requires hemolysis, elevated liver enzymes, and thrombocytopenia typically with hypertension, none of which are present. Acute fatty liver of pregnancy presents later with a hepatocellular or mixed pattern and can progress to encephalopathy, not isolated pruritus. Ascending cholangitis presents with fever and right upper quadrant pain, not isolated nocturnal pruritus in pregnancy.",
    "id": 178
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 29-year-old man has intermittent mild jaundice noted only during a viral illness and fasting, with normal complete blood count, normal reticulocyte count, and normal transaminases and alkaline phosphatase. What is the most likely explanation?",
    "options": {
      "A": "Primary biliary cholangitis, because small-duct autoimmune injury waxes and wanes",
      "B": "Choledocholithiasis, because an intermittently obstructing stone causes fluctuating bilirubin",
      "C": "Gilbert syndrome, because reduced conjugating enzyme activity is unmasked by stress or fasting",
      "D": "Drug-induced liver injury, because an unreported supplement produced fluctuating hepatocellular damage"
    },
    "answer": "C",
    "explanation": "Gilbert syndrome is a benign, common reduction in UDP-glucuronosyltransferase activity that produces mild, fluctuating unconjugated hyperbilirubinemia unmasked by fasting or illness, with entirely normal enzymes and no hemolysis, matching this presentation exactly. Choledocholithiasis would produce a cholestatic pattern with elevated alkaline phosphatase, which is normal here. Primary biliary cholangitis causes a persistent cholestatic pattern, not an isolated normal-enzyme fluctuation. Drug-induced liver injury would be expected to elevate transaminases, which are normal in this patient.",
    "id": 179
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 60-year-old woman presents with fever, right upper quadrant pain, and jaundice, and appears acutely ill with early signs of hypotension. Which management step is most urgently indicated?",
    "options": {
      "A": "Iron studies and ceruloplasmin to evaluate for hereditary metabolic liver disease",
      "B": "Outpatient hepatology referral for further evaluation of chronic liver disease",
      "C": "Reassurance and repeat bilirubin fractionation in two weeks as an outpatient",
      "D": "Urgent biliary decompression alongside antibiotics for suspected ascending cholangitis"
    },
    "answer": "D",
    "explanation": "Charcot's triad of fever, right upper quadrant pain, and jaundice signals ascending cholangitis, a surgical and interventional emergency in which infected obstructed bile can rapidly progress to shock, so urgent decompression via endoscopy or interventional radiology alongside antibiotics is required. Outpatient referral is far too slow for a patient showing early hypotension from sepsis. Reassurance and delayed outpatient testing ignore an acute life-threatening presentation. Hereditary metabolic workup is appropriate for unexplained chronic hepatocellular disease, not an acute septic biliary emergency.",
    "id": 180
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 40-year-old woman has hepatocellular-pattern liver enzymes, elevated immunoglobulin G, and a positive anti-smooth muscle antibody, with no alcohol use, medication exposure, or viral risk factors identified. Which diagnosis is most likely?",
    "options": {
      "A": "Alcoholic hepatitis, because AST exceeds ALT by more than a two-to-one ratio",
      "B": "Primary sclerosing cholangitis, because ductal fibrosis is linked to inflammatory bowel disease",
      "C": "Autoimmune hepatitis, because antibody and immunoglobulin findings support hepatocyte-directed autoimmunity",
      "D": "Ischemic hepatitis, because a hypotensive episode produced acute hepatocellular necrosis"
    },
    "answer": "C",
    "explanation": "Autoimmune hepatitis should be considered in women with a hepatocellular pattern, elevated immunoglobulin G, and positive anti-smooth muscle or antinuclear antibodies, exactly matching this presentation. Primary sclerosing cholangitis produces a cholestatic, not hepatocellular, pattern and is linked to ulcerative colitis rather than autoantibodies. Alcoholic hepatitis requires a substantial drinking history, which is explicitly absent here. Ischemic hepatitis requires a preceding hypotensive or hypoxic insult, which is not described in this vignette.",
    "id": 181
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "Right upper quadrant ultrasound in a jaundiced patient with a cholestatic enzyme pattern shows a dilated common bile duct with high clinical suspicion of an obstructing stone based on classic biliary colic and enzyme trends. What is the most appropriate next step?",
    "options": {
      "A": "Proceed directly to ERCP for combined diagnostic and therapeutic stone extraction",
      "B": "Obtain MRCP first because it is noninvasive despite lower probability utility here",
      "C": "Order EUS first to evaluate for a small pancreatic or biliary mass lesion",
      "D": "Repeat ultrasound in several weeks to reassess for spontaneous stone passage"
    },
    "answer": "A",
    "explanation": "When pretest probability of an obstructing stone is high, proceeding directly to ERCP is appropriate because it combines diagnostic visualization with therapeutic stone extraction in a single session, avoiding a separate diagnostic step. MRCP is better reserved for intermediate-probability cases where noninvasive anatomic definition is needed before deciding on intervention. EUS is most useful when a small stone is suspected despite a nondiagnostic MRCP or when tissue sampling of a mass is required, not as the first step in a high-probability stone case. Simply repeating ultrasound delays definitive care in a patient likely to need urgent decompression.",
    "id": 182
  },
  {
    "chapter": 19,
    "domain": "Gastroenterology",
    "question": "A 55-year-old man with known cirrhosis develops worsening confusion and a flapping tremor when his wrists are extended and dorsiflexed. Which underlying process does this bedside finding most directly reflect?",
    "options": {
      "A": "Ischemic hepatitis, because reduced perfusion causes rapid transaminase elevation",
      "B": "Hepatic encephalopathy, because impaired hepatic detoxification allows toxin buildup affecting the brain",
      "C": "Choledocholithiasis, because an obstructing stone raises conjugated bilirubin acutely",
      "D": "Hemolytic anemia, because red cell destruction elevates unconjugated bilirubin levels"
    },
    "answer": "B",
    "explanation": "Asterixis, the flapping tremor elicited with arms extended and wrists dorsiflexed, is a bedside sign of hepatic encephalopathy, reflecting impaired hepatic detoxifying function in a patient with advanced liver disease. Ischemic hepatitis causes transaminase elevation from hypoperfusion but does not directly explain a neuromuscular finding like asterixis. Choledocholithiasis causes obstructive jaundice through mechanical duct blockage, unrelated to encephalopathy or tremor. Hemolytic anemia raises unconjugated bilirubin through red cell breakdown, a process distinct from the synthetic and detoxifying failure that produces asterixis.",
    "id": 183
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 68-year-old man reports that food feels like it sticks in his chest a few seconds after he swallows it. He denies coughing or choking during the act of swallowing itself. Which category of dysphagia does this history most strongly suggest?",
    "options": {
      "A": "Esophageal dysphagia requiring endoscopic evaluation",
      "B": "Oropharyngeal dysphagia from bulbar muscle weakness",
      "C": "Globus sensation without true dysphagia",
      "D": "Oropharyngeal dysphagia from pharyngeal candidiasis"
    },
    "answer": "A",
    "explanation": "A sensation of food sticking after the swallow has occurred, rather than difficulty initiating the swallow, localizes the problem to the esophagus and should prompt upper endoscopy. One of the other choices and D are wrong because oropharyngeal dysphagia presents with trouble initiating swallowing, often with coughing or choking within a second of the attempt, not a delayed sticking sensation. Another choice is wrong because globus is a persistent sensation of a lump unrelated to swallowing and is a diagnosis of exclusion, not the first-line interpretation of this history.",
    "id": 184
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 45-year-old woman with a long history of atopy presents with a first episode of meat impaction in the esophagus at a restaurant. Endoscopy shows a subtle ring with otherwise normal-appearing mucosa. What is the most appropriate next step?",
    "options": {
      "A": "Reassure her that the ring alone explains the impaction",
      "B": "Proceed directly to esophageal manometry testing",
      "C": "Obtain esophageal biopsies from multiple levels",
      "D": "Start empiric proton pump inhibitor and reassess in a year"
    },
    "answer": "C",
    "explanation": "Given her atopic history and food impaction, eosinophilic esophagitis must be actively considered even though the mucosa looks largely normal, since EoE can be histologically present despite subtle or absent visual findings, so biopsies from multiple esophageal levels are indicated. Attributing the impaction to the ring alone risks missing a common and treatable diagnosis. Manometry is reserved for cases where structural and inflammatory causes have already been excluded. A prolonged empiric PPI trial without biopsy delays the correct diagnosis in a patient with alarm features for EoE.",
    "id": 185
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 72-year-old man reports progressive dysphagia to solids over the past two months, now with difficulty even with soft foods, plus a 15-pound unintentional weight loss. He has a 40-pack-year smoking history. What is the most appropriate next step?",
    "options": {
      "A": "Empiric acid suppression trial for eight weeks first",
      "B": "Reassurance since weight loss is likely from poor appetite",
      "C": "Prompt upper endoscopy with biopsy of the esophagus",
      "D": "Outpatient videofluoroscopic modified barium swallow study"
    },
    "answer": "C",
    "explanation": "Progressive dysphagia with weight loss in an older patient with a heavy smoking history is esophageal or gastric malignancy until proven otherwise and warrants prompt endoscopy with biopsy rather than empiric therapy. One of the other choices delays diagnosis by treating this as reflux without ruling out cancer first. Another choice inappropriately dismisses a red-flag symptom combination. The remaining choice is the correct test for suspected oropharyngeal dysphagia, but this patient's presentation localizes to the esophagus, not the oropharynx.",
    "id": 186
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 55-year-old woman reports dysphagia to both solids and liquids simultaneously since her symptoms began, along with occasional regurgitation of undigested food. Barium esophagram shows tapering of the distal esophagus with a bird's-beak appearance. Which diagnosis is most likely?",
    "options": {
      "A": "Achalasia due to impaired lower sphincter relaxation",
      "B": "Schatzki ring causing intermittent solid dysphagia",
      "C": "Peptic stricture from chronic reflux disease",
      "D": "Eosinophilic esophagitis with fibrostenotic rings"
    },
    "answer": "A",
    "explanation": "Simultaneous solid and liquid dysphagia from onset favors a motility disorder, and the bird's-beak tapering on esophagram is the classic radiographic finding of achalasia, caused by loss of myenteric inhibitory neurons and impaired lower esophageal sphincter relaxation. Peptic stricture and Schatzki ring are mechanical lesions that typically cause solid-predominant, often intermittent dysphagia rather than simultaneous solid-liquid difficulty. Eosinophilic esophagitis also usually presents with intermittent solid food dysphagia rather than the bird's-beak esophagram finding described here.",
    "id": 187
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 78-year-old woman develops a large ischemic stroke involving the brainstem. Which of the following is the most appropriate immediate step regarding her oral intake and swallowing?",
    "options": {
      "A": "Allow a regular diet since she is otherwise alert",
      "B": "Formal swallow evaluation before resuming oral intake",
      "C": "Start tube feeding permanently without further assessment",
      "D": "Wait two weeks before any swallow assessment occurs"
    },
    "answer": "B",
    "explanation": "Brainstem strokes carry a high risk of clinically significant dysphagia and silent aspiration, so formal swallow evaluation before oral intake, diet, or oral medications is standard of care in acute stroke management. Allowing a regular diet without screening risks unrecognized silent aspiration and pneumonia. Committing to permanent tube feeding without assessment is premature, since many patients recover swallow function over days to weeks. Waiting two weeks unnecessarily delays a bedside screen that should occur promptly after the acute event.",
    "id": 188
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 30-year-old man with asthma and eczema undergoes endoscopy for recurrent solid food dysphagia; the mucosa appears entirely normal with no rings, furrows, or exudates. Which statement best reflects appropriate management?",
    "options": {
      "A": "EoE can be excluded since the mucosa looks unremarkable",
      "B": "Biopsies should still be taken because EoE can appear normal",
      "C": "Manometry should replace biopsy as the next diagnostic step",
      "D": "A normal endoscopy confirms a purely functional esophageal disorder"
    },
    "answer": "B",
    "explanation": "Eosinophilic esophagitis can be present with an endoscopically normal-appearing esophagus, so biopsies from multiple levels should be obtained regardless of visual findings, especially in a young atopic patient with this presentation. Concluding that a normal appearance excludes EoE would miss a common, treatable cause of dysphagia. Manometry is used to evaluate motility disorders after structural and inflammatory causes are excluded, not as a substitute for biopsy. Labeling the symptom as functional at this stage skips the biopsy step that is central to this specific clinical scenario.",
    "id": 189
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 60-year-old man reports intermittent dysphagia and regurgitation of undigested food, halitosis, and a palpable neck mass. Which initial imaging study is preferred over endoscopy in this scenario?",
    "options": {
      "A": "High-resolution esophageal manometry to assess peristalsis",
      "B": "Ambulatory pH monitoring to evaluate for reflux disease",
      "C": "CT chest with contrast to stage possible malignancy",
      "D": "Barium esophagram, given the risk of perforation with endoscopy"
    },
    "answer": "D",
    "explanation": "This presentation is classic for Zenker's diverticulum, and barium esophagram is preferred as the initial test because endoscopy carries a meaningful risk of perforating the diverticular pouch. Manometry is used for suspected motility disorders after structural causes are addressed, not for a suspected Zenker's diverticulum. CT chest is not the described first-line test for this presentation in the chapter's diagnostic pathway. Ambulatory pH monitoring evaluates reflux and is not a primary tool for dysphagia workup at all.",
    "id": 190
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 40-year-old woman with known systemic sclerosis reports dysphagia along with severe, treatment-refractory heartburn. Which underlying esophageal abnormality best explains both symptoms together?",
    "options": {
      "A": "Diffuse esophageal spasm causing simultaneous chest pain",
      "B": "Isolated Schatzki ring at the squamocolumnar junction",
      "C": "Zenker's diverticulum through Killian's triangle weakness",
      "D": "Weak aperistaltic esophagus with hypotensive lower sphincter"
    },
    "answer": "D",
    "explanation": "Scleroderma-associated esophageal dysmotility produces a weak, aperistaltic esophageal body along with a hypotensive lower esophageal sphincter, which explains both the dysphagia and the severe reflux in this patient. Diffuse esophageal spasm causes uncoordinated contractions and chest pain but is not specifically linked to scleroderma or severe refractory reflux. A Schatzki ring is a mechanical cause of intermittent solid dysphagia unrelated to connective tissue disease. Zenker's diverticulum is a pharyngeal structural lesion causing oropharyngeal symptoms, not esophageal motility failure with reflux.",
    "id": 191
  },
  {
    "chapter": 20,
    "domain": "Gastroenterology",
    "question": "A 50-year-old man undergoes endoscopy with biopsies for dysphagia; both structural lesions and eosinophilic esophagitis are ruled out, yet his symptoms persist. What is the most appropriate next diagnostic step?",
    "options": {
      "A": "Repeat endoscopy immediately without new clinical findings",
      "B": "High-resolution esophageal manometry to assess motility",
      "C": "Diagnose a functional esophageal disorder by default",
      "D": "Long-term empiric proton pump inhibitor without further testing"
    },
    "answer": "B",
    "explanation": "Once mechanical and inflammatory causes have been reasonably excluded by endoscopy and biopsy, manometry is the correct next step to evaluate for a primary motility disorder such as achalasia or diffuse esophageal spasm. Repeating endoscopy without new information does not add diagnostic value and bypasses the motility category entirely. Defaulting to a functional diagnosis prematurely skips a major differential category that still has a dedicated confirmatory test available. Continuing empiric PPI therapy indefinitely delays the correct workup rather than pursuing objective evaluation.",
    "id": 192
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 45-year-old woman notes dark reddish urine after eating beets. Urinalysis dipstick is negative for blood, and microscopy shows no red blood cells. What is the most likely explanation for her urine color?",
    "options": {
      "A": "Early IgA nephropathy causing synpharyngitic gross hematuria",
      "B": "Rhabdomyolysis causing myoglobinuria from muscle breakdown",
      "C": "Intravascular hemolysis causing hemoglobinuria from free hemoglobin",
      "D": "Ingested dietary pigment causing pseudohematuria without true blood"
    },
    "answer": "D",
    "explanation": "A negative dipstick with no red cells on microscopy in colored urine points to an ingested pigment such as beets, since true blood and free heme pigments both turn the dipstick positive. Myoglobinuria and hemoglobinuria produce a dipstick positive for blood despite absent red cells, unlike this negative dipstick. IgA nephropathy would show true red blood cells on microscopy, which is absent here. Pigmented food ingestion best fits a negative dipstick with no red cells.",
    "id": 193
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 19-year-old man develops gross hematuria one to two days after a sore throat, with no edema or hypertension. Which diagnosis best fits this synpharyngitic timing pattern?",
    "options": {
      "A": "IgA nephropathy from mucosal immune complex deposition",
      "B": "Post-streptococcal glomerulonephritis from delayed immune complexes",
      "C": "Renal cell carcinoma discovered incidentally on imaging",
      "D": "Bladder cancer presenting with painless gross hematuria"
    },
    "answer": "A",
    "explanation": "IgA nephropathy classically causes gross hematuria within one to two days of a mucosal respiratory or gastrointestinal infection, a pattern termed synpharyngitic hematuria, matching this vignette exactly. Post-streptococcal glomerulonephritis instead develops one to three weeks after infection as immune complexes form, which does not fit this rapid timing. Renal cell carcinoma and bladder cancer are not typically triggered by recent pharyngitis and lack this temporal association. The rapid onset after sore throat is the key discriminating clue favoring IgA nephropathy.",
    "id": 194
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 68-year-old man with a 40-pack-year smoking history has painless gross hematuria. Initial CT urography is unremarkable. What is the most appropriate next step?",
    "options": {
      "A": "Order anti-GBM and ANCA serologies to evaluate for vasculitis",
      "B": "Reassure the patient and repeat urinalysis in six months",
      "C": "Attribute the bleeding to benign prostatic hyperplasia and observe",
      "D": "Proceed to cystoscopy despite the reassuring imaging result"
    },
    "answer": "D",
    "explanation": "Small papillary or flat urothelial lesions of the bladder can be entirely invisible on CT, ultrasound, or MRI, so cystoscopy must be paired with upper tract imaging in high-risk patients rather than relying on imaging alone. Simply reassuring the patient risks missing bladder cancer, the most critical diagnosis not to miss in this population. Attributing hematuria to BPH before excluding malignancy is a classic anchoring error in an older smoker. Serologic testing for glomerulonephritis is not indicated here since the presentation and risk factors point toward a urologic rather than glomerular source.",
    "id": 195
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 30-year-old woman has hematuria, a serum creatinine rising from baseline, hypertension, and 3+ proteinuria. Which finding on urine microscopy would most strongly support a glomerular source?",
    "options": {
      "A": "Isomorphic red blood cells without any casts present",
      "B": "Dysmorphic red blood cells and red cell casts in the sediment",
      "C": "Numerous white blood cells with bacteria on Gram stain",
      "D": "Calcium oxalate crystals scattered throughout the sediment"
    },
    "answer": "B",
    "explanation": "Dysmorphic red blood cells and red cell casts reflect red cells deformed by passage through a damaged glomerular basement membrane and are a specific finding supporting a glomerular source, fitting this patient's proteinuria, hypertension, and rising creatinine. Isomorphic red cells without casts instead suggest a non-glomerular, urologic origin. White cells with bacteria point toward infection such as cystitis or pyelonephritis rather than glomerulonephritis. Calcium oxalate crystals are associated with nephrolithiasis, a structural rather than glomerular process.",
    "id": 196
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 55-year-old man on warfarin with a therapeutic INR develops an episode of gross hematuria. What is the most appropriate management approach?",
    "options": {
      "A": "Lower the INR target and monitor hematuria at future visits",
      "B": "Hold warfarin immediately and repeat testing once it is stopped",
      "C": "Attribute the bleeding to therapeutic anticoagulation and reassure him",
      "D": "Pursue full urologic workup because anticoagulation may unmask a lesion"
    },
    "answer": "D",
    "explanation": "Anticoagulation should not be assumed to be the sole cause of hematuria, since a clinically meaningful proportion of anticoagulated patients with hematuria harbor an underlying urologic lesion that the anticoagulation merely unmasked. Bleeding at a therapeutic INR is itself a reason for suspicion of a structural lesion rather than reassurance, so this patient warrants full evaluation. Holding or reversing anticoagulation without pursuing the cause trades a manageable diagnostic question for real thromboembolic risk. Simply lowering the INR target does not address the need to evaluate for an underlying structural cause.",
    "id": 197
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 22-year-old marathon runner develops microscopic hematuria discovered on a routine urinalysis performed the day after a long race, without other symptoms or risk factors. What is the most appropriate next step?",
    "options": {
      "A": "Repeat urinalysis after a period of rest before further evaluation",
      "B": "Proceed immediately to CT urography and cystoscopy",
      "C": "Refer urgently to nephrology for renal biopsy consideration",
      "D": "Order ANCA and anti-GBM serologies to exclude vasculitis"
    },
    "answer": "A",
    "explanation": "Vigorous exercise, particularly endurance running, is a recognized and generally benign cause of transient hematuria, so repeating urinalysis after rest is reasonable before committing a low-risk patient to extensive testing. Proceeding immediately to imaging and cystoscopy is not warranted in a young, low-risk patient without red flags. Nephrology referral for biopsy is premature without evidence of a glomerular process such as proteinuria or dysmorphic red cells. Serologic testing for vasculitis is not indicated in this benign, self-limited clinical context.",
    "id": 198
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 70-year-old woman presents with sudden severe flank pain, hematuria, fever, and rigors. Imaging reveals an obstructing ureteral stone with a dilated, infected collecting system above it. What is the most urgent next step?",
    "options": {
      "A": "Oral antibiotics with scheduled elective lithotripsy in coming weeks",
      "B": "Intravenous antibiotics alone with close outpatient follow-up imaging",
      "C": "Urgent decompression via percutaneous nephrostomy or ureteral stent placement",
      "D": "Observation with serial creatinine measurements over several days"
    },
    "answer": "C",
    "explanation": "An infected, obstructed urinary system is a true urologic emergency because it can progress rapidly to urosepsis and irreversible renal damage unless the obstruction is relieved promptly, independent of antibiotics. Antibiotics alone, whether intravenous or oral, do not address the obstruction and are insufficient as sole therapy in this setting. Elective lithotripsy delays necessary urgent decompression and risks clinical deterioration. Observation with serial labs fails to address an emergency requiring immediate intervention.",
    "id": 199
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 60-year-old man has hematuria, family history of renal failure and deafness, and progressive sensorineural hearing loss. Which condition best explains this combination of findings?",
    "options": {
      "A": "Alport syndrome from a hereditary type IV collagen disorder",
      "B": "Thin basement membrane disease with a benign lifelong course",
      "C": "IgA nephropathy triggered by recent mucosal infection",
      "D": "Autosomal dominant polycystic kidney disease with cyst hemorrhage"
    },
    "answer": "A",
    "explanation": "Alport syndrome is a hereditary type IV collagen disorder that should be suspected when hematuria is accompanied by a family history of renal failure and sensorineural hearing loss, and it carries a much less favorable prognosis than thin basement membrane disease. Thin basement membrane disease typically causes isolated hematuria with preserved renal function and no associated deafness, unlike this case. IgA nephropathy is associated with mucosal infections rather than a hereditary deafness and renal failure pattern. Polycystic kidney disease presents with flank pain and bilateral renal enlargement rather than hearing loss.",
    "id": 200
  },
  {
    "chapter": 21,
    "domain": "Nephrology",
    "question": "A 65-year-old man treated with curative intent for bladder cancer two years ago now develops new microscopic hematuria on routine follow-up urinalysis. What is the most appropriate interpretation and next step?",
    "options": {
      "A": "Attribute the finding to expected post-treatment radiation cystitis alone",
      "B": "Assume benign residual scarring and defer further testing indefinitely",
      "C": "Treat with heightened suspicion for recurrence and pursue evaluation",
      "D": "Recheck urinalysis in one year as part of routine surveillance"
    },
    "answer": "C",
    "explanation": "New hematuria in a patient with a prior urothelial malignancy treated with curative intent should be treated with heightened suspicion for recurrence rather than assumed benign, since these patients carry substantially elevated baseline risk. Assuming benign scarring or deferring evaluation indefinitely ignores this elevated recurrence risk. Attributing the finding solely to radiation cystitis without evaluation risks missing an actual recurrence. Waiting a full year for repeat testing delays timely detection of a potentially recurrent malignancy.",
    "id": 201
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A 68-year-old man with renal artery stenosis is started on lisinopril for hypertension. Three days later his creatinine rises sharply from 1.0 to 2.4 mg/dL. What is the mechanism of this acute kidney injury?",
    "options": {
      "A": "Renal vein thrombosis occurs because ACE inhibitors increase blood viscosity",
      "B": "Direct tubular toxicity from the ACE inhibitor damages proximal tubule cells",
      "C": "Acute interstitial nephritis develops from a hypersensitivity reaction to lisinopril",
      "D": "Loss of efferent arteriolar constriction reduces glomerular filtration pressure across the stenosis"
    },
    "answer": "D",
    "explanation": "ACE inhibitors block angiotensin II-mediated efferent arteriolar constriction, which a stenotic kidney depends on to maintain filtration pressure, causing a hemodynamic (not toxic) fall in GFR. One of the other choices is wrong because ACE inhibitors are not direct tubular toxins. Another choice is wrong because AIN is a hypersensitivity reaction with a different time course and urinalysis findings, not the mechanism here. The remaining choice is wrong because ACE inhibitors do not cause renal vein thrombosis or hyperviscosity.",
    "id": 202
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A hospitalized patient develops AKI after several days of aminoglycoside therapy. Urinalysis shows muddy brown granular casts and renal tubular epithelial cells. Which diagnosis best fits this picture?",
    "options": {
      "A": "Acute tubular necrosis from nephrotoxin exposure",
      "B": "Acute interstitial nephritis from a drug hypersensitivity reaction",
      "C": "Postrenal obstruction from an undiagnosed pelvic malignancy",
      "D": "Glomerulonephritis from an underlying systemic vasculitic process"
    },
    "answer": "A",
    "explanation": "Muddy brown granular casts and sloughed tubular epithelial cells are the classic urinalysis finding in ATN, and aminoglycosides are a well-known nephrotoxin causing this injury after several days of use. AIN instead shows white cell casts and eosinophiluria, not muddy brown casts. Postrenal obstruction typically shows a bland sediment rather than tubular debris. Glomerulonephritis produces red cell casts and dysmorphic red cells, which are absent here.",
    "id": 203
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient on chronic diuretic therapy develops AKI. The clinician wants to distinguish prerenal azotemia from intrinsic ATN but knows the FeNa may be unreliable. Which alternative calculation should be used instead?",
    "options": {
      "A": "Fractional excretion of potassium, since diuretics do not alter potassium handling",
      "B": "Fractional excretion of urea, since urea handling is less affected by diuretics",
      "C": "Fractional excretion of sodium repeated after diuretic washout for several weeks",
      "D": "Fractional excretion of creatinine, since creatinine reabsorption is unaffected by diuretics"
    },
    "answer": "B",
    "explanation": "FeUrea is preferred in diuretic-treated patients because proximal tubular urea reabsorption depends on volume status rather than distal sodium handling, which diuretics disrupt. FeNa remains unreliable regardless of washout timing in the acute setting, making the choice “Fractional excretion of sodium repeated after diuretic washout for several weeks” impractical. Potassium and creatinine fractional excretions are not standard tools used for this distinction, so the choice “Fractional excretion of potassium, since diuretics do not alter potassium handling” and D are incorrect.",
    "id": 204
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "An elderly man presents with confusion and a creatinine of 6.0 mg/dL. Bedside bladder scan reveals a large post-void residual and a palpable suprapubic mass. What is the most appropriate immediate step?",
    "options": {
      "A": "Renal biopsy to evaluate for an underlying glomerular process",
      "B": "Emergent hemodialysis to correct the elevated creatinine promptly",
      "C": "Empiric intravenous albumin challenge to assess for hepatorenal physiology",
      "D": "Bladder catheterization as both diagnostic and therapeutic intervention"
    },
    "answer": "D",
    "explanation": "A palpable bladder with a large post-void residual strongly suggests bladder outlet obstruction, and catheterization both confirms the diagnosis and relieves it immediately, often improving renal function quickly. Dialysis does not address the underlying obstructive cause and is not the first step here. Albumin challenge is used to evaluate hepatorenal syndrome in cirrhotic patients, not obstructive uropathy. Biopsy is reserved for suspected glomerular or vasculitic disease, which this presentation does not suggest.",
    "id": 205
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient with cirrhosis, ascites, and rising creatinine has diuretics stopped and receives a trial of intravenous albumin, but the creatinine fails to improve. Which diagnosis is now supported?",
    "options": {
      "A": "Prerenal azotemia, because volume expansion is expected to fail in true hypovolemia",
      "B": "Hepatorenal syndrome, because renal function did not improve despite volume expansion",
      "C": "Acute interstitial nephritis, because albumin does not treat drug-induced hypersensitivity",
      "D": "Postrenal obstruction, because albumin cannot relieve a mechanical urinary blockage"
    },
    "answer": "B",
    "explanation": "Hepatorenal syndrome is a diagnosis of exclusion confirmed when creatinine fails to improve after diuretic discontinuation and an adequate albumin challenge, reflecting splanchnic vasodilation with renal vasoconstriction rather than true hypovolemia. Prerenal azotemia is wrong because prerenal azotemia typically responds to volume expansion, the opposite of what occurred. The other choices describe unrelated processes that were not being tested by the albumin trial and are not suggested by this scenario.",
    "id": 206
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient found down for an unknown period after a fall has AKI, dark urine, and a markedly elevated creatine kinase. Which mechanism of renal injury is most likely responsible?",
    "options": {
      "A": "Bilateral ureteral compression from an undiagnosed retroperitoneal malignancy",
      "B": "Immune complex deposition causing diffuse proliferative glomerulonephritis",
      "C": "Eosinophilic interstitial infiltration triggered by a new medication exposure",
      "D": "Myoglobin-mediated direct tubular toxicity and intraluminal cast formation"
    },
    "answer": "D",
    "explanation": "A prolonged down time with elevated creatine kinase points to rhabdomyolysis, in which myoglobin causes direct tubular toxicity, cast formation, and vasoconstriction. One of the other choices describes a glomerulonephritis mechanism unrelated to muscle breakdown. Another choice describes AIN, which requires a temporal drug exposure rather than a fall and elevated CK. The remaining choice describes postrenal obstruction, which does not explain the elevated creatine kinase in this vignette.",
    "id": 207
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient develops AKI, hematuria, proteinuria, hemoptysis, and sinusitis over two weeks. Urinalysis shows red blood cell casts and dysmorphic red cells. What is the most appropriate next step?",
    "options": {
      "A": "Renal ultrasound alone, since obstruction is the most likely explanation for these findings",
      "B": "Reassurance and outpatient follow-up since red cell casts are a nonspecific finding",
      "C": "Empiric antibiotic therapy targeting a presumed acute interstitial nephritis process",
      "D": "Urgent nephrology consultation for likely ANCA-associated vasculitis or anti-GBM disease"
    },
    "answer": "D",
    "explanation": "Red cell casts, dysmorphic red cells, hematuria, proteinuria, and multi-organ involvement (lung, sinus) strongly suggest a glomerular or vasculitic process like ANCA-associated vasculitis or anti-GBM disease, which can progress to irreversible failure within days without urgent immunosuppression. One of the other choices is wrong because red cell casts are a specific, not nonspecific, marker of glomerular disease. Another choice is wrong because AIN presents with white cell casts and eosinophiluria, not red cell casts. The remaining choice is wrong because obstruction produces a bland sediment, not red cell casts.",
    "id": 208
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient with sepsis and recent contrast exposure has AKI attributed to ATN by the primary team, and no renal ultrasound is ordered because the cause seems clear. What is the main risk of this approach?",
    "options": {
      "A": "The patient will inevitably require permanent dialysis regardless of any imaging obtained",
      "B": "A coexisting obstructive process, such as a stone or malignancy, could be missed entirely",
      "C": "Contrast nephropathy always requires biopsy confirmation before treatment can begin",
      "D": "Sepsis-associated ATN cannot be diagnosed without first obtaining a renal ultrasound"
    },
    "answer": "B",
    "explanation": "AKI causes often coexist, and reflexively accepting one plausible explanation risks missing a concurrent obstructive cause like a ureteral stone or compressive malignancy, which is reversible if caught early. One of the other choices is incorrect because outcome is not predetermined and imaging can change management. Another choice is incorrect because contrast nephropathy is a clinical diagnosis, not one requiring biopsy. The remaining choice is incorrect because ATN can be diagnosed clinically and by urinalysis without ultrasound, though ultrasound remains important to exclude obstruction.",
    "id": 209
  },
  {
    "chapter": 22,
    "domain": "Nephrology",
    "question": "A patient with AKI develops a potassium of 7.2 mEq/L refractory to medical therapy along with worsening dyspnea from volume overload. What is the most appropriate next step regardless of the underlying AKI etiology?",
    "options": {
      "A": "A trial of intravenous albumin to assess for an underlying hepatorenal mechanism",
      "B": "Completion of the full prerenal, intrinsic, and postrenal workup before any intervention",
      "C": "Urgent renal replacement therapy initiated in parallel with the diagnostic workup",
      "D": "Outpatient nephrology referral once the patient has been medically stabilized at home"
    },
    "answer": "C",
    "explanation": "Refractory hyperkalemia and volume overload with respiratory compromise are classic indications for urgent dialysis that apply regardless of etiology and should proceed alongside, not after, diagnostic evaluation. One of the other choices is dangerous because it delays life-saving therapy while awaiting full workup completion. Another choice applies specifically to suspected hepatorenal syndrome in cirrhosis, not this general emergency. The remaining choice is inappropriate given the severity and urgency of the presentation described.",
    "id": 210
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A 68-year-old man with poorly controlled diabetes presents with serum sodium of 128 mEq/L and blood glucose of 540 mg/dL. Measured serum osmolality is elevated. What is the most likely explanation for the low sodium value?",
    "options": {
      "A": "Pseudohyponatremia from severe hypertriglyceridemia in plasma",
      "B": "Translocational hyponatremia from glucose drawing water out of cells",
      "C": "SIADH triggered by an occult small cell lung cancer",
      "D": "Hypovolemic hyponatremia from thiazide diuretic use"
    },
    "answer": "B",
    "explanation": "Elevated glucose acts as an osmotically active solute that draws water from cells into the extracellular space, diluting measured sodium while measured osmolality remains elevated, which is the hallmark of translocational hyponatremia. Pseudohyponatremia is wrong because it is caused by hyperlipidemia or hyperproteinemia and typically shows normal, not elevated, measured osmolality. SIADH is wrong because it would present with low, not elevated, serum osmolality. Hypovolemic hyponatremia from thiazides is also a hypotonic (low osmolality) process and does not fit an elevated osmolality picture driven by glucose.",
    "id": 211
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A woman with metastatic small cell lung cancer has a sodium of 122 mEq/L, low serum osmolality, and no edema on exam. Urine osmolality is 350 mOsm/kg and urine sodium is 60 mEq/L. Before diagnosing SIADH, which two conditions should be excluded first?",
    "options": {
      "A": "Pseudohyponatremia and translocational hyponatremia from lab artifact",
      "B": "Cirrhosis and nephrotic syndrome as hypervolemic causes",
      "C": "Hypothyroidism and adrenal insufficiency as reversible euvolemic causes",
      "D": "Rhabdomyolysis and tumor lysis syndrome from tissue breakdown"
    },
    "answer": "C",
    "explanation": "SIADH is a diagnosis of exclusion, and since hypothyroidism and adrenal insufficiency are treatable causes of euvolemic hyponatremia that can mimic SIADH, TSH and morning cortisol should be checked before finalizing the diagnosis. Cirrhosis and nephrotic syndrome are hypervolemic causes and would present with edema or ascites, which this patient lacks. Pseudohyponatremia and translocational hyponatremia are excluded earlier via serum osmolality, which is already confirmed low here. Rhabdomyolysis and tumor lysis syndrome are hyperkalemia mechanisms, not relevant to this hyponatremia workup.",
    "id": 212
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A patient with decompensated heart failure and ascites has a sodium of 129 mEq/L along with peripheral edema and elevated jugular venous pressure. What is the most appropriate initial management for the hyponatremia in this setting?",
    "options": {
      "A": "Immediate hypertonic saline regardless of symptom severity",
      "B": "Isotonic saline infusion to expand effective circulating volume",
      "C": "Free water restriction rather than volume expansion or normal saline",
      "D": "Stress-dose corticosteroids for presumed adrenal insufficiency"
    },
    "answer": "C",
    "explanation": "This is hypervolemic hyponatremia from heart failure, where reduced effective circulating volume drives ADH release despite total body sodium and water excess, so free water restriction is correct and opposite to what is used in hypovolemic hyponatremia. Isotonic saline would worsen volume overload since the patient already has excess total body sodium and water. Hypertonic saline is reserved for severe symptomatic hyponatremia with seizure or coma, not routine hypervolemic hyponatremia. Adrenal insufficiency is a euvolemic cause and does not fit this edematous, volume-overloaded presentation.",
    "id": 213
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A patient with chronic hyponatremia of unknown duration is treated with hypertonic saline and the sodium rises faster than the intended conservative rate over 24 hours. What delayed complication is this rapid overcorrection most likely to cause?",
    "options": {
      "A": "Acute tubular necrosis from hypertonic saline nephrotoxicity",
      "B": "Acute cerebral edema occurring within minutes of the infusion",
      "C": "Immediate onset ventricular fibrillation from membrane instability",
      "D": "Osmotic demyelination syndrome presenting days after correction"
    },
    "answer": "D",
    "explanation": "Brain cells adapted to chronic hypotonicity by extruding organic osmolytes cannot re-adapt quickly, so overly rapid correction causes relative cellular dehydration that produces osmotic demyelination syndrome, a delayed injury classically affecting the pons that appears days later. Cerebral edema is the opposite problem, caused by hyponatremia itself, not overcorrection. Ventricular fibrillation is a hyperkalemia complication from ECG changes, not a hyponatremia correction issue. Acute tubular necrosis is not a described complication of hypertonic saline correction in this chapter's framework.",
    "id": 214
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A dialysis-independent CKD patient's routine labs show potassium of 6.9 mEq/L, but the patient feels well and the sample was drawn after a difficult, prolonged tourniquet application. What is the best next step before initiating emergent hyperkalemia treatment?",
    "options": {
      "A": "Obtain an ECG and a repeat potassium on a non-hemolyzed sample",
      "B": "Administer intravenous calcium gluconate and insulin immediately",
      "C": "Arrange emergent dialysis given the markedly elevated value",
      "D": "Discontinue the patient's ACE inhibitor and recheck in one week"
    },
    "answer": "A",
    "explanation": "Pseudohyperkalemia from hemolysis or a difficult draw is common, so an ECG should be obtained and a repeat sample drawn without prolonged tourniquet time or via a plasma sample before committing to aggressive treatment. Emergent treatment with calcium and insulin risks unnecessary harm such as hypoglycemia if the value is spurious. Emergent dialysis is likewise premature and potentially harmful if the potassium is not truly elevated. Stopping the ACE inhibitor without confirming a true, clinically significant elevation abandons a beneficial cardiorenal medication based on a possibly artifactual result.",
    "id": 215
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "An elderly man with stage 3 CKD on lisinopril has been stable, but after starting ibuprofen for knee pain his potassium rises from 4.8 to 6.2 mEq/L. Which mechanism best explains why the NSAID precipitated this change?",
    "options": {
      "A": "NSAIDs cause direct hemolysis leading to pseudohyperkalemia artifact",
      "B": "NSAIDs impair renin release and reduce renal blood flow and excretion",
      "C": "NSAIDs promote transcellular potassium shift via insulin deficiency",
      "D": "NSAIDs cause rhabdomyolysis with massive intracellular potassium release"
    },
    "answer": "B",
    "explanation": "NSAIDs reduce renal blood flow and impair renin release, decreasing aldosterone-driven potassium excretion, which combines with the patient's existing CKD and ACE inhibitor use to exceed his excretory reserve, illustrating the additive multi-hit nature of chronic hyperkalemia. NSAIDs do not cause hemolysis or pseudohyperkalemia as a mechanism. They are not associated with insulin deficiency or transcellular shifts. Rhabdomyolysis is not a recognized mechanism of NSAID-induced hyperkalemia in this framework.",
    "id": 216
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A patient's potassium returns at 6.1 mEq/L with peaked T waves on ECG, while another patient's potassium is 6.8 mEq/L with a completely normal ECG. According to the chapter's teaching on risk stratification, how should urgency be determined?",
    "options": {
      "A": "The ECG findings should anchor urgency rather than the number alone",
      "B": "The higher absolute potassium value always dictates greater urgency",
      "C": "Urgency should be based solely on estimated glomerular filtration rate",
      "D": "Both patients require identical emergent treatment based on any elevation"
    },
    "answer": "A",
    "explanation": "The chapter explicitly teaches that ECG changes indicate destabilized cardiac membrane excitability and should anchor clinical decision-making, so the patient with peaked T waves at a lower potassium is the more urgent problem despite the lower number. Relying on the absolute value alone is explicitly discouraged since ECG progression varies between patients and is not linear. Basing urgency solely on renal function ignores the acute risk of cardiac instability. Treating both identically ignores the chapter's core point that ECG findings, not the number, should drive urgency.",
    "id": 217
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A patient with hyponatremia has a urine osmolality of 550 mOsm/kg despite a low serum osmolality, no edema, and normal volume status on exam. Which underlying process is this urine finding most consistent with?",
    "options": {
      "A": "Persistent inappropriate ADH activity as seen in SIADH",
      "B": "Complete suppression of ADH from primary polydipsia",
      "C": "Extrarenal sodium loss with appropriate renal sodium retention",
      "D": "Pseudohyponatremia from an elevated serum protein level"
    },
    "answer": "A",
    "explanation": "A urine osmolality inappropriately concentrated above roughly 100 mOsm/kg relative to a low serum osmolality indicates persistent ADH activity despite dilute plasma, which is the defining feature of SIADH, consistent with the euvolemic exam here. Primary polydipsia typically produces a maximally dilute urine as the kidney appropriately suppresses ADH in response to excess free water intake, the opposite of this finding. Extrarenal sodium loss is assessed by urine sodium, not osmolality, and applies to hypovolemic patients, not this euvolemic one. Pseudohyponatremia would show a normal measured osmolality, not this scenario of confirmed hypotonicity with concentrated urine.",
    "id": 218
  },
  {
    "chapter": 23,
    "domain": "Nephrology",
    "question": "A patient develops severe metabolic acidosis and is found to have a potassium of 6.4 mEq/L with normal renal function and no history of tissue injury. What mechanism most likely accounts for this hyperkalemia?",
    "options": {
      "A": "Transcellular shift as hydrogen ions enter cells exchanging for potassium",
      "B": "Decreased renal excretion from reduced functioning nephron mass",
      "C": "Increased dietary potassium intake overwhelming excretory capacity",
      "D": "Pseudohyperkalemia from marked thrombocytosis during sample clotting"
    },
    "answer": "A",
    "explanation": "Metabolic acidosis promotes a transcellular shift in which hydrogen ions move intracellularly in exchange for potassium moving extracellularly, raising serum potassium without any change in total body potassium or renal function. Decreased renal excretion is unlikely here since renal function is explicitly normal. Increased intake is not described and is rarely sufficient alone with normal renal function. Pseudohyperkalemia is a laboratory artifact unrelated to acid-base status and was not mentioned in this patient's history.",
    "id": 219
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A 34-year-old woman describes recurrent unilateral, pulsating headaches lasting 6-24 hours with nausea and light sensitivity, sometimes preceded by visual zigzag lines. Which diagnosis best fits this pattern?",
    "options": {
      "A": "Cluster headache, because periorbital pain with autonomic features defines this presentation",
      "B": "Tension-type headache, because bilateral pressing pain is the expected primary pattern here",
      "C": "Migraine, because the pattern matches unilateral pulsating pain with nausea, photophobia, and aura",
      "D": "Medication overuse headache, because frequent analgesic use explains a chronic daily pattern"
    },
    "answer": "C",
    "explanation": "The description of recurrent unilateral pulsating pain lasting hours, with nausea, photophobia, and visual aura, is classic for migraine. Tension-type headache is bilateral, pressing, and lacks nausea or photophobia, so The choice “tension-type headache, because bilateral pressing pain is the expected primary pattern here” is wrong. Cluster headache is much shorter (15 minutes to 3 hours), strictly periorbital, and accompanied by autonomic signs like lacrimation or ptosis, which are absent here, so The choice “cluster headache, because periorbital pain with autonomic features defines this presentation” is wrong. Medication overuse headache requires a history of frequent acute analgesic use, which is not mentioned, so The choice “medication overuse headache, because frequent analgesic use explains a chronic daily pattern” is wrong.",
    "id": 220
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A 45-year-old man presents with the sudden onset of the worst headache of his life, reaching maximal intensity within about a minute. What is the most appropriate next step?",
    "options": {
      "A": "Obtain emergent non-contrast CT of the head given the thunderclap onset",
      "B": "Reassure the patient and discharge home because migraine attacks vary in severity",
      "C": "Order outpatient MRI of the brain because gradual imaging workup is preferred here",
      "D": "Start empiric antibiotics because meningitis is the most likely explanation for this pain"
    },
    "answer": "A",
    "explanation": "A thunderclap headache, defined by reaching peak intensity within seconds to a minute, must be treated as subarachnoid hemorrhage until proven otherwise, making emergent non-contrast CT the correct first step. Discharging the patient without workup ignores a red-flag onset pattern, so The choice “reassure the patient and discharge home because migraine attacks vary in severity” is wrong. Outpatient MRI introduces unacceptable delay for a potentially life-threatening vascular emergency, so The choice “order outpatient mri of the brain because gradual imaging workup is preferred here” is wrong. Meningitis typically presents with fever and neck stiffness rather than an isolated sudden-onset thunderclap pain, so The choice “start empiric antibiotics because meningitis is the most likely explanation for this pain” is wrong.",
    "id": 221
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A patient presenting 30 hours after a thunderclap headache has a negative non-contrast CT of the head. What should be done next?",
    "options": {
      "A": "Obtain CT angiography of the neck to evaluate for arterial dissection instead",
      "B": "Discharge the patient because a negative CT reliably excludes hemorrhage now",
      "C": "Repeat the CT scan in one week to reassess for delayed hemorrhage findings",
      "D": "Perform a lumbar puncture to check for xanthochromia and red cell counts"
    },
    "answer": "D",
    "explanation": "CT sensitivity for subarachnoid hemorrhage declines meaningfully after the first several hours as blood is diluted and resorbed, so beyond the early window a negative scan cannot exclude hemorrhage, and lumbar puncture is required. Discharging based on a negative CT alone risks missing a hemorrhage or an unruptured aneurysm at risk of rebleeding, so The choice “discharge the patient because a negative ct reliably excludes hemorrhage now” is wrong. Repeating CT a week later does not address the current risk and delays diagnosis, so The choice “repeat the ct scan in one week to reassess for delayed hemorrhage findings” is wrong. Dissection workup is reasonable in other clinical contexts but does not substitute for excluding subarachnoid hemorrhage after a thunderclap presentation, so The choice “obtain ct angiography of the neck to evaluate for arterial dissection instead” is wrong.",
    "id": 222
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A 68-year-old woman reports new headache, scalp tenderness, and jaw pain when chewing that resolves with rest. What is the most urgent concern to address?",
    "options": {
      "A": "Sinusitis, because facial pressure with chewing pain suggests a dental source",
      "B": "Tension-type headache, because bilateral pressing pain typically develops at this age",
      "C": "Giant cell arteritis, because untreated disease risks sudden irreversible vision loss",
      "D": "Medication overuse headache, because chronic analgesic use is common in older adults"
    },
    "answer": "C",
    "explanation": "New headache after age fifty with scalp tenderness and jaw claudication is classic for giant cell arteritis, which requires urgent evaluation and empiric treatment because delayed care can cause irreversible blindness. Tension-type headache does not explain jaw claudication or scalp tenderness, so The choice “tension-type headache, because bilateral pressing pain typically develops at this age” is wrong. Sinusitis produces facial pressure worsened by bending forward with nasal symptoms, not jaw claudication, so The choice “sinusitis, because facial pressure with chewing pain suggests a dental source” is wrong. Medication overuse headache requires a documented pattern of frequent analgesic use, which is not described here, so The choice “medication overuse headache, because chronic analgesic use is common in older adults” is wrong.",
    "id": 223
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A postpartum woman develops a subacute, progressive headache with papilledema and a focal seizure. Which condition should be strongly suspected given the hypercoagulable postpartum state?",
    "options": {
      "A": "Cerebral venous sinus thrombosis, because pregnancy and postpartum status raise clot risk",
      "B": "Tension-type headache, because postpartum stress commonly triggers bilateral pressing pain",
      "C": "Cluster headache, because postpartum hormonal shifts commonly provoke autonomic attacks",
      "D": "Sinusitis, because postpartum congestion frequently produces facial pressure and pain"
    },
    "answer": "A",
    "explanation": "Cerebral venous sinus thrombosis presents with a subacute, progressive headache accompanied by papilledema, seizures, or focal deficits, and disproportionately affects patients in hypercoagulable states including pregnancy and the postpartum period, matching this presentation. Tension-type headache does not cause papilledema or seizures, so The choice “tension-type headache, because postpartum stress commonly triggers bilateral pressing pain” is wrong. Cluster headache produces brief periorbital attacks with autonomic features, not papilledema or seizures, so The choice “cluster headache, because postpartum hormonal shifts commonly provoke autonomic attacks” is wrong. Sinusitis causes facial pressure and congestion, not papilledema or seizure activity, so The choice “sinusitis, because postpartum congestion frequently produces facial pressure and pain” is wrong.",
    "id": 224
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A patient with known episodic migraine now uses a combination analgesic nearly every day and reports her headaches are progressively worsening despite frequent dosing. What is the most likely explanation?",
    "options": {
      "A": "Giant cell arteritis, because progressive headache in any adult suggests arterial inflammation",
      "B": "New brain tumor, because progressive worsening always indicates a structural mass lesion",
      "C": "Medication overuse headache, because frequent acute analgesic use is perpetuating the pain",
      "D": "Subarachnoid hemorrhage, because progressively worsening pain reflects an unrepaired aneurysm"
    },
    "answer": "C",
    "explanation": "Frequent use of acute analgesics in a patient with an underlying primary headache disorder is the defining exposure for medication overuse headache, which paradoxically worsens the very headache it is meant to treat. Brain tumor is possible but is not suggested here without additional features like morning predominance or focal deficits, and the history strongly points to medication frequency, so The choice “new brain tumor, because progressive worsening always indicates a structural mass lesion” is wrong. Giant cell arteritis requires older age and features like jaw claudication or scalp tenderness, not present here, so The choice “giant cell arteritis, because progressive headache in any adult suggests arterial inflammation” is wrong. Subarachnoid hemorrhage presents with thunderclap onset, not a gradually worsening chronic pattern, so The choice “subarachnoid hemorrhage, because progressively worsening pain reflects an unrepaired aneurysm” is wrong.",
    "id": 225
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A young obese woman presents with headache, pulsatile tinnitus, transient visual dimming episodes, and papilledema on fundoscopic exam. Which diagnosis fits best?",
    "options": {
      "A": "Idiopathic intracranial hypertension, because this profile reflects elevated pressure without a mass",
      "B": "Cluster headache, because pulsatile tinnitus is a typical ipsilateral autonomic feature described",
      "C": "Tension-type headache, because bilateral pressing pain commonly causes visual dimming episodes",
      "D": "Sinusitis, because nasal pressure symptoms commonly produce papilledema on examination"
    },
    "answer": "A",
    "explanation": "Idiopathic intracranial hypertension classically affects young, obese women and presents with headache, pulsatile tinnitus, transient visual obscurations, and papilledema, matching this vignette precisely. Cluster headache autonomic features include lacrimation, ptosis, and nasal congestion, not tinnitus or papilledema, so The choice “cluster headache, because pulsatile tinnitus is a typical ipsilateral autonomic feature described” is wrong. Tension-type headache does not cause papilledema or visual obscurations, so The choice “tension-type headache, because bilateral pressing pain commonly causes visual dimming episodes” is wrong. Sinusitis causes facial pressure and congestion but does not produce papilledema, so The choice “sinusitis, because nasal pressure symptoms commonly produce papilledema on examination” is wrong.",
    "id": 226
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "A man reports strictly one-sided periorbital pain lasting 45 minutes, occurring nightly for two weeks, with ipsilateral tearing and nasal congestion, during which he paces restlessly. Which diagnosis is most consistent?",
    "options": {
      "A": "Idiopathic intracranial hypertension, because episodic periorbital pain reflects elevated pressure",
      "B": "Migraine, because unilateral pain with associated autonomic symptoms is a defining feature",
      "C": "Tension-type headache, because episodic bilateral pain often includes autonomic symptoms too",
      "D": "Cluster headache, because unilateral periorbital pain with autonomic features and restlessness fits"
    },
    "answer": "D",
    "explanation": "Cluster headache produces excruciating, strictly unilateral periorbital pain lasting 15 minutes to 3 hours, clustered over weeks with ipsilateral autonomic features, and patients are characteristically restless during attacks, exactly matching this presentation. Migraine patients typically seek a dark, quiet room rather than pacing, and lack this clockwork periorbital pattern, so The choice “migraine, because unilateral pain with associated autonomic symptoms is a defining feature” is wrong. Tension-type headache is bilateral and lacks autonomic features entirely, so The choice “tension-type headache, because episodic bilateral pain often includes autonomic symptoms too” is wrong. Idiopathic intracranial hypertension presents with a more constant headache alongside papilledema and tinnitus, not brief clustered attacks, so The choice “idiopathic intracranial hypertension, because episodic periorbital pain reflects elevated pressure” is wrong.",
    "id": 227
  },
  {
    "chapter": 24,
    "domain": "Neurology",
    "question": "An 82-year-old man on warfarin reports several weeks of worsening headache along with new confusion and fluctuating alertness after a minor fall two weeks earlier. What should be suspected first?",
    "options": {
      "A": "Tension-type headache, because bilateral pressing pain commonly follows minor head trauma",
      "B": "Subdural hematoma, because anticoagulation and minor trauma favor an insidious bleed",
      "C": "Migraine, because new-onset attacks with confusion frequently begin in elderly patients",
      "D": "Cluster headache, because periorbital attacks commonly follow minor trauma in older men"
    },
    "answer": "B",
    "explanation": "Subdural hematoma should be considered in older patients on anticoagulation with even minor head trauma, since it can present insidiously over days to weeks with headache, confusion, and fluctuating consciousness, exactly as described. Tension-type headache does not cause confusion or fluctuating consciousness, so The choice “tension-type headache, because bilateral pressing pain commonly follows minor head trauma” is wrong. Migraine rarely has its first onset in advanced age and does not typically cause confusion, so The choice “migraine, because new-onset attacks with confusion frequently begin in elderly patients” is wrong. Cluster headache causes brief periorbital pain with autonomic signs, not confusion or fluctuating alertness, so The choice “cluster headache, because periorbital attacks commonly follow minor trauma in older men” is wrong.",
    "id": 228
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A 78-year-old man is brought in by family who report he was normal yesterday but today cannot stay focused during conversation, seems to drift in and out, and is worse this evening than this morning. Which feature is most specific for delirium rather than dementia?",
    "options": {
      "A": "Stable orientation deficits present for the past three years",
      "B": "Gradual memory loss progressing steadily over several years",
      "C": "Acute onset with a fluctuating course and prominent inattention",
      "D": "A longstanding psychiatric history with chronic mood symptoms"
    },
    "answer": "C",
    "explanation": "Delirium is defined by acute onset, fluctuation over hours, and core inattention, which matches this vignette. Gradual decline over years without fluctuation describes dementia, not the acute change described here. Stable deficits for years reflect a chronic baseline rather than a new process. A longstanding psychiatric history points toward primary psychiatric disease, which typically preserves attention and orientation.",
    "id": 229
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "An elderly hospitalized woman becomes acutely confused. Before pursuing any other history, laboratory tests, or imaging, which single bedside test should be obtained immediately in nearly every such patient?",
    "options": {
      "A": "Ammonia level, because hepatic encephalopathy is the most common cause",
      "B": "Fingerstick glucose, because severe hypoglycemia causes rapid, reversible harm",
      "C": "Lumbar puncture, because central nervous system infection must be excluded first",
      "D": "Non-contrast head CT, because structural lesions are the most frequent cause"
    },
    "answer": "B",
    "explanation": "Bedside glucose should be checked immediately in virtually every patient with altered mental status because hypoglycemia can rapidly cause permanent injury yet is quickly and safely corrected. Ammonia testing is reserved for patients with known or suspected liver disease, not a reflexive first step. Lumbar puncture is reserved for cases with genuine suspicion of CNS infection. Head CT is low-yield and not first-line without focal findings, trauma, or anticoagulation.",
    "id": 230
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A 70-year-old woman with dementia at baseline develops new agitation and inattention over the past day, fluctuating between confusion and near-normal conversation. Her family confirms this is different from her usual state. What is the most appropriate next step?",
    "options": {
      "A": "Defer any workup until a formal neuropsychological evaluation is arranged",
      "B": "Reassure the family that this reflects expected dementia progression",
      "C": "Discharge home since baseline dementia already explains the confusion",
      "D": "Initiate a systematic search for a reversible precipitant of delirium"
    },
    "answer": "D",
    "explanation": "An acute, fluctuating change from a demented patient's known baseline should be treated as delirium superimposed on dementia and prompts the same systematic search for a reversible cause used in any delirious patient. Attributing this abrupt change to expected progression risks missing a treatable process, since dementia itself does not fluctuate hour to hour. Discharging without evaluation ignores a likely acute medical precipitant. Neuropsychological testing is not the urgent priority in an acutely fluctuating presentation.",
    "id": 231
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "An 84-year-old man on warfarin reports a minor fall two weeks ago and now presents with gradually worsening confusion over several days. He denies significant head injury. What diagnosis must be actively considered given this history?",
    "options": {
      "A": "Early Alzheimer disease, because gradual decline over days is typical",
      "B": "Primary generalized anxiety disorder, because falls provoke situational worry",
      "C": "Subdural hematoma, because slow bleeding can lag the fall by weeks",
      "D": "Asymptomatic bacteriuria, because elderly patients often have positive urine"
    },
    "answer": "C",
    "explanation": "Subdural hematoma should be actively considered in any elderly or anticoagulated patient with new confusion after even a seemingly trivial fall, since slow bleeding can present days to weeks later. Anxiety disorder does not explain a progressive confusional state and is not a diagnosis suggested by this history. Alzheimer disease progresses over months to years, not days, and does not fit an acute post-fall change. Asymptomatic bacteriuria is a common incidental finding but does not explain this trauma-associated presentation and should not be assumed causal without more workup.",
    "id": 232
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A hospitalized 82-year-old woman has a urinalysis showing bacteria and white cells but no dysuria, urgency, or suprapubic pain. She is confused with a new focal facial droop. Why is it inappropriate to attribute her confusion solely to the urinalysis findings?",
    "options": {
      "A": "Focal neurologic deficits are a known feature of urinary tract infection",
      "B": "Urinalysis results are always falsely positive in catheterized elderly patients",
      "C": "Urinary tract infection never causes delirium in any elderly population",
      "D": "Asymptomatic bacteriuria is common and a focal deficit suggests stroke instead"
    },
    "answer": "D",
    "explanation": "Asymptomatic bacteriuria is extremely common in older adults and does not establish causation for delirium, and a new focal deficit such as facial droop should prompt urgent evaluation for stroke or another structural process rather than premature closure on the urine finding. Urinalysis results are not universally false, they are simply common and often reflect colonization. Urinary infection can occasionally contribute to delirium, so the correct concern is anchoring bias, not impossibility. Focal deficits are not an expected feature of urinary tract infection and instead point toward a separate neurologic process.",
    "id": 233
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A nurse describes an 80-year-old hospitalized patient as quiet, somnolent, and unusually withdrawn but not agitated or combative. Structured attention testing reveals impaired digit span and inability to spell a word backward. Which statement best characterizes this presentation?",
    "options": {
      "A": "This confirms major depression since psychomotor slowing is diagnostic",
      "B": "This pattern excludes delirium because agitation must always be present",
      "C": "This represents normal aging and requires no further evaluation at all",
      "D": "This is likely hypoactive delirium, which is frequently mistaken for fatigue"
    },
    "answer": "D",
    "explanation": "Hypoactive delirium presents with lethargy, withdrawal, and reduced psychomotor activity rather than agitation, and is frequently mistaken for fatigue, sedation, or depression despite carrying a comparable or worse prognosis. Delirium does not require agitation, since the hypoactive subtype is actually more common in hospitalized elderly patients. Normal aging does not produce an acute attentional deficit, so further evaluation is required. Depression cannot be confirmed on this basis alone without excluding an acute delirious process first, especially given the attention deficit found on exam.",
    "id": 234
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A 65-year-old man with cirrhosis develops confusion and asterixis. His family notes he has not had a bowel movement in four days and was recently started on a new opioid for back pain. Which approach best reflects the chapter's teaching on this presentation?",
    "options": {
      "A": "Treat elevated ammonia while also seeking and correcting the precipitant",
      "B": "Treat only the ammonia level since it fully explains the entire presentation",
      "C": "Ignore constipation and opioid use since they are unrelated to encephalopathy",
      "D": "Assume dementia given his age and defer any metabolic workup entirely"
    },
    "answer": "A",
    "explanation": "Hepatic encephalopathy often has an identifiable precipitant such as constipation, gastrointestinal bleeding, infection, or a new sedating medication, so treatment should address both the ammonia-driven process and the precipitant. Treating ammonia alone without addressing constipation or the new opioid ignores a likely correctable trigger and risks recurrence. Constipation and opioids are directly relevant precipitants per the chapter, not unrelated factors. Assuming dementia ignores an acute presentation with a clear metabolic and pharmacologic explanation.",
    "id": 235
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A 55-year-old woman with no focal neurologic findings and no trauma history is confused after being diagnosed with pneumonia and started on a new anticholinergic sleep aid. According to the recommended workup sequence, what should occur before neuroimaging is pursued?",
    "options": {
      "A": "Immediate non-contrast head CT regardless of the absence of focal findings",
      "B": "A thorough search for infectious, metabolic, and medication-related causes",
      "C": "Immediate lumbar puncture regardless of meningismus or fever findings",
      "D": "Referral for outpatient neuropsychological testing before further workup"
    },
    "answer": "B",
    "explanation": "The recommended sequence addresses common, reversible causes first, so with an identified infectious source and a deliriogenic medication, the priority is a thorough metabolic, infectious, and pharmacologic evaluation rather than escalating immediately to imaging. Neuroimaging is low-yield without focal findings or trauma and should not be reflexively ordered in this scenario. Lumbar puncture is reserved for genuine suspicion of CNS infection, which is not present here. Neuropsychological testing is not an urgent step in an acute delirium workup.",
    "id": 236
  },
  {
    "chapter": 25,
    "domain": "Neurology",
    "question": "A 60-year-old man is brought in tremulous, diaphoretic, tachycardic, and hypertensive two days after hospital admission, and family reports he drinks heavily at home. What is the most appropriate immediate concern?",
    "options": {
      "A": "Primary anxiety disorder, because autonomic symptoms reflect situational stress",
      "B": "Hyperthyroidism, because tremor and tachycardia always indicate thyroid storm",
      "C": "Alcohol withdrawal, because untreated cases can progress to seizures or delirium tremens",
      "D": "Chronic dementia progression, because agitation is an expected late feature"
    },
    "answer": "C",
    "explanation": "Tremor, diaphoresis, tachycardia, and hypertension in a heavy drinker after abrupt hospitalization-related cessation strongly suggest alcohol withdrawal, which can progress to seizures and life-threatening delirium tremens if unrecognized. Thyroid storm is possible but tremor and tachycardia alone do not always indicate it, and the history here points more specifically to withdrawal. Anxiety disorder does not typically produce this constellation of autonomic instability tied temporally to cessation of alcohol use. Dementia does not present acutely with these autonomic findings and does not fit this time course.",
    "id": 237
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 68-year-old man reports brief episodes of spinning sensation lasting under a minute, reliably triggered by rolling over in bed. He has no headache, hearing loss, or focal weakness. Which diagnostic approach is most appropriate?",
    "options": {
      "A": "Perform HINTS exam because that distinguishes stroke from neuritis",
      "B": "Obtain urgent MRI with diffusion-weighted imaging before any treatment",
      "C": "Perform Dix-Hallpike maneuver and treat with repositioning if positive",
      "D": "Order orthostatic vital signs because presyncope is most likely here"
    },
    "answer": "C",
    "explanation": "The brief, positionally triggered pattern is classic for BPPV, which is diagnosed clinically with a positive Dix-Hallpike maneuver and requires no imaging when no red flags are present; a canalith repositioning procedure can follow immediately. MRI (B) is reserved for acute persistent vestibular syndrome with equivocal findings, not classic BPPV. HINTS (C) is designed for continuous, days-long vertigo (acute persistent vestibular syndrome), not brief positional episodes. Orthostatic vitals (D) evaluate presyncope, but this patient's pattern is clearly vertiginous and positional, not orthostatic.",
    "id": 238
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 45-year-old woman has recurrent episodes of vertigo lasting 30 minutes to 3 hours, accompanied by fluctuating unilateral hearing loss, tinnitus, and aural fullness. Which diagnosis best fits this pattern?",
    "options": {
      "A": "Meniere's disease because of hydrops causing fluctuating hearing loss",
      "B": "Vestibular migraine because episodic vertigo without headache still counts",
      "C": "Benign paroxysmal positional vertigo because it is the most common cause",
      "D": "Vestibular neuritis because viral inflammation produces episodic symptoms"
    },
    "answer": "A",
    "explanation": "Episodic vertigo lasting twenty minutes to several hours with fluctuating unilateral hearing loss, tinnitus, and aural fullness is the classic presentation of Meniere's disease from endolymphatic hydrops. Vestibular migraine (B) typically lacks the auditory symptoms described here. BPPV (C) causes brief, positionally triggered episodes lasting seconds, not hours, and spares hearing. Vestibular neuritis (D) is a continuous, not episodic, syndrome lasting days and also spares hearing unless labyrinthitis is present.",
    "id": 239
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 72-year-old woman with hypertension and atrial fibrillation presents with continuous vertigo, nausea, and gait unsteadiness for two days. Head CT is normal. Which statement about further evaluation is most accurate?",
    "options": {
      "A": "A normal head CT does not reliably exclude posterior fossa stroke here",
      "B": "A normal head CT excludes stroke because CT detects all infarcts",
      "C": "No further workup is needed because symptoms match vestibular neuritis",
      "D": "Only orthostatic vital signs are needed because she likely has presyncope"
    },
    "answer": "A",
    "explanation": "Non-contrast head CT is notoriously insensitive for posterior fossa strokes due to bone artifact, so a normal CT cannot be used to reassure against stroke in acute persistent vestibular syndrome, especially with significant vascular risk factors. One of the other choices is factually wrong since CT frequently misses small posterior fossa infarcts. Another choice prematurely assumes a benign diagnosis without performing the HINTS exam, which is the appropriate next step. The remaining choice is incorrect because her presentation is continuous vertigo with gait unsteadiness, not a presyncopal pattern.",
    "id": 240
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "During a HINTS exam on a patient with acute continuous vertigo, the head impulse test shows no corrective saccade (appears normal), and nystagmus is direction-changing. How should this result be interpreted?",
    "options": {
      "A": "It requires repeating in three days because early testing is unreliable",
      "B": "It is reassuring for neuritis because a normal head impulse test excludes stroke",
      "C": "It is inconclusive because the head impulse test result contradicts nystagmus",
      "D": "It is concerning for a central lesion because both findings suggest stroke"
    },
    "answer": "D",
    "explanation": "A normal-appearing head impulse test in a patient with severe continuous vertigo is paradoxically worrisome because it suggests the vestibulo-ocular reflex arc is intact despite severe symptoms, pointing toward a central cause; direction-changing nystagmus independently also indicates a central lesion. One of the other choices reverses the correct interpretation, since it is the abnormal, corrective-saccade result that is reassuring for peripheral neuritis. Another choice is wrong because both findings are concordant, both pointing centrally. The remaining choice misapplies the concept of repeat MRI timing to bedside exam findings, which should prompt urgent evaluation now.",
    "id": 241
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 55-year-old man presents with acute continuous vertigo and new severe thunderclap headache with neck pain after a recent chiropractic neck manipulation. What is the most appropriate immediate concern?",
    "options": {
      "A": "Vestibular migraine because headache and vertigo often occur together",
      "B": "Benign paroxysmal positional vertigo because manipulation can dislodge otoconia",
      "C": "Vertebral artery dissection because of the trauma and headache pattern",
      "D": "Multisensory disequilibrium because multiple systems may be affected"
    },
    "answer": "C",
    "explanation": "A new, thunderclap-quality headache with neck pain following neck manipulation is a classic red flag combination for vertebral artery dissection, which can cause posterior circulation ischemia presenting with vertigo. BPPV (B) does not typically present with thunderclap headache or neck pain. Vestibular migraine (C) is a reasonable cause of episodic vertigo with headache but does not explain the acute red-flag features after trauma. Multisensory disequilibrium (D) is a chronic condition of the elderly, not an acute presentation with red flags.",
    "id": 242
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 30-year-old woman with a family history of migraine reports recurrent spontaneous episodes of vertigo lasting several hours, often without accompanying headache. Which statement best guides her diagnosis?",
    "options": {
      "A": "Vestibular migraine is unlikely because headache must always be present",
      "B": "Vestibular migraine should be suspected despite the absence of headache",
      "C": "Meniere's disease is more likely because episodes last several hours",
      "D": "BPPV is most likely because it is the most common vertigo cause overall"
    },
    "answer": "B",
    "explanation": "Vestibular migraine is substantially underdiagnosed and frequently presents without a temporally associated headache, so a personal or family migraine history combined with episodic spontaneous vertigo should raise suspicion even without headache. One of the other choices is incorrect because headache is not required for the diagnosis. Meniere's disease (C) would classically also include fluctuating hearing loss and tinnitus, which are not described here. BPPV (D) causes brief positionally triggered episodes, not spontaneous multi-hour episodes.",
    "id": 243
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "An 80-year-old woman on multiple antihypertensives reports chronic unsteadiness on most days for several months, worse in the dark and on uneven ground, without a single dominant neurologic finding. What is the best next step?",
    "options": {
      "A": "Order MRI with diffusion imaging because central stroke must be excluded first",
      "B": "Perform medication reconciliation and assess vision, gait, and proprioception broadly",
      "C": "Perform HINTS exam because chronic dizziness always requires this bedside test",
      "D": "Reassure the patient because chronic dizziness in the elderly is rarely significant"
    },
    "answer": "B",
    "explanation": "Chronic dizziness in the elderly frequently reflects multisensory disequilibrium from combined vestibular, visual, and proprioceptive decline, often compounded by polypharmacy, so a broad systematic assessment across these systems along with medication review is the appropriate approach. MRI (B) is not indicated for this chronic, non-acute presentation. HINTS (C) is specifically designed for acute persistent vestibular syndrome, not chronic dizziness. Reassurance alone (D) ignores the substantial fall risk and functional morbidity associated with this presentation.",
    "id": 244
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A 60-year-old man reports brief episodes of dizziness with palpitations and a sensation the heart is racing, occurring without any positional trigger. Which initial workup is most appropriate?",
    "options": {
      "A": "Electrocardiogram along with glucose and orthostatic vital sign measurement",
      "B": "Dix-Hallpike maneuver because positional testing confirms most vertigo causes",
      "C": "HINTS exam because it is the standard test for all dizziness complaints",
      "D": "Immediate MRI because brainstem stroke must be the leading concern"
    },
    "answer": "A",
    "explanation": "Brief episodes with palpitations and no positional trigger suggest a non-vestibular, likely cardiac arrhythmic cause, so basic testing including ECG, glucose, and orthostatic vitals is the appropriate initial workup. Dix-Hallpike (B) is used for suspected positionally triggered BPPV, which does not fit this history. HINTS (C) is specific to acute persistent vestibular syndrome with continuous vertigo and nystagmus, not this presentation. MRI (D) is not indicated since there is no vestibular or brainstem symptom pattern described here.",
    "id": 245
  },
  {
    "chapter": 26,
    "domain": "Neurology",
    "question": "A resident examines a patient with two days of continuous vertigo, finds normal strength, reflexes, sensation, and cranial nerves, and concludes the cause is peripheral. What is the flaw in this reasoning?",
    "options": {
      "A": "The general exam is sufficient because it detects all cerebellar strokes",
      "B": "A normal general neurologic exam cannot substitute for the HINTS exam",
      "C": "The conclusion is correct because normal findings always exclude stroke",
      "D": "The patient needs Dix-Hallpike testing instead of any further examination"
    },
    "answer": "B",
    "explanation": "A small cerebellar or brainstem stroke can produce entirely normal strength, sensation, reflexes, and cranial nerve findings while still showing a central pattern on HINTS, so relying on a reassuring general neurologic exam alone is a well-documented and consequential diagnostic error. One of the other choices is false since the general exam is considerably less sensitive for the specific ocular motor abnormalities HINTS detects. Another choice repeats this same flawed logic and is incorrect. Dix-Hallpike (D) is used for suspected positional BPPV, not for continuous acute persistent vertigo.",
    "id": 246
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 68-year-old man develops sudden right hemiparesis, aphasia, and left gaze preference. CT head shows no hemorrhage. Which mechanism best explains this presentation?",
    "options": {
      "A": "Complex migraine with aura spreading over minutes",
      "B": "Lacunar infarct from lipohyalinosis of a penetrating arteriole",
      "C": "Large vessel occlusion producing a cortically based infarct with cortical signs",
      "D": "Todd's paralysis following an unwitnessed focal seizure"
    },
    "answer": "C",
    "explanation": "Aphasia and gaze preference are cortical signs, indicating a large, cortically based territory infarct such as a middle cerebral artery occlusion, which is the choice “Large vessel occlusion producing a cortically based infarct with cortical signs”. Lacunar strokes classically spare the cortex and produce pure motor, pure sensory, or ataxic syndromes without aphasia or neglect, so The choice “lacunar infarct from lipohyalinosis of a penetrating arteriole” is wrong. Migraine and Todd's paralysis are mimics typically supported by a preceding aura or witnessed seizure, neither of which is described here, so C and D are wrong.",
    "id": 247
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 45-year-old woman with poorly controlled hypertension and diabetes presents with pure motor weakness of the face, arm, and leg on one side, with no aphasia, neglect, or sensory loss. Which stroke subtype is most consistent with this pattern?",
    "options": {
      "A": "Large vessel atherosclerotic occlusion of the middle cerebral artery",
      "B": "Cardioembolic stroke from newly diagnosed atrial fibrillation",
      "C": "Small vessel lacunar infarct from chronic hypertensive arteriolar disease",
      "D": "Subarachnoid hemorrhage from a ruptured saccular aneurysm"
    },
    "answer": "C",
    "explanation": "Pure motor hemiparesis without cortical signs in a patient with chronic hypertension and diabetes is the classic lacunar syndrome from lipohyalinosis of small penetrating arterioles, making A correct. Cardioembolic and large vessel strokes typically produce larger, cortically based deficits with aphasia, neglect, or gaze preference, so B and C are wrong. Subarachnoid hemorrhage classically presents with a sudden severe headache rather than an isolated pure motor deficit, so The choice “subarachnoid hemorrhage from a ruptured saccular aneurysm” is wrong.",
    "id": 248
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 72-year-old man is brought in for acute left-sided weakness. Bedside glucose is 32 mg/dL. After glucose correction, his weakness completely resolves within minutes. What is the most likely explanation for the initial presentation?",
    "options": {
      "A": "Cardioembolic stroke from paroxysmal atrial fibrillation",
      "B": "Hypoglycemia mimicking a focal stroke syndrome",
      "C": "Lacunar infarct from small vessel hypertensive disease",
      "D": "Intracerebral hemorrhage in the basal ganglia"
    },
    "answer": "B",
    "explanation": "Rapid, complete resolution of a focal deficit immediately after glucose correction confirms hypoglycemia as the cause, since profound hypoglycemia can produce a lateralized deficit indistinguishable from stroke at the bedside, making A correct. True ischemic strokes, whether cardioembolic or lacunar, would not resolve within minutes of glucose administration alone, so B and C are wrong. Intracerebral hemorrhage would not be expected to resolve completely and rapidly with glucose correction, so The choice “intracerebral hemorrhage in the basal ganglia” is wrong.",
    "id": 249
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 30-year-old woman reports fifteen minutes of visual scintillations followed by unilateral hand tingling that spread slowly over twenty minutes, then resolved, followed by a throbbing headache. She has had similar episodes for years. What feature most supports a stroke mimic rather than acute ischemia?",
    "options": {
      "A": "Sudden, maximal-at-onset neurological deficit involving multiple vascular territories simultaneously, unlike her gradual spread",
      "B": "Gradual spread of symptoms over minutes followed by a headache, matching her usual pattern",
      "C": "Crossed sensory findings on exam suggesting a discrete brainstem lesion rather than migraine",
      "D": "New atrial fibrillation identified on cardiac telemetry monitoring during this hospital admission workup"
    },
    "answer": "B",
    "explanation": "A gradually spreading sensory and visual disturbance followed by headache, consistent with the patient's established migraine pattern, strongly favors complex migraine with aura over stroke, supporting A. Sudden, maximal-at-onset deficits are the classic pattern of embolic stroke, not migraine, making B incorrect in this context. Crossed findings and new atrial fibrillation are stroke-specific clues that are not described in this vignette, so C and D are wrong.",
    "id": 250
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 55-year-old man presents with vertigo, diplopia, dysarthria, and numbness of the left face with weakness of the right arm and leg. Why is this presentation particularly prone to delayed recognition as a stroke?",
    "options": {
      "A": "Posterior circulation symptoms overlap heavily with benign vestibular and migrainous causes",
      "B": "Anterior circulation strokes always present identically to peripheral vertigo syndromes",
      "C": "Crossed findings are diagnostic of a benign functional neurologic disorder",
      "D": "Lacunar strokes commonly produce vertigo, diplopia, and crossed sensory findings"
    },
    "answer": "A",
    "explanation": "Posterior circulation strokes, marked by vertigo, diplopia, dysarthria, and crossed findings, are frequently misattributed to benign peripheral vestibular disorders or intoxication, leading to delayed recognition, which makes A correct. Anterior circulation strokes instead present with the classically recognized triad of weakness, facial droop, and speech disturbance, so The choice “anterior circulation strokes always present identically to peripheral vertigo syndromes” is wrong. Crossed findings actually point toward a brainstem lesion, not a functional disorder, so The choice “crossed findings are diagnostic of a benign functional neurologic disorder” is wrong, and lacunar syndromes are pure motor or sensory patterns without these brainstem features, so The choice “lacunar strokes commonly produce vertigo, diplopia, and crossed sensory findings” is wrong.",
    "id": 251
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A patient wakes up with new right-sided weakness; she was last seen normal at bedtime eight hours earlier. Why does this history significantly complicate her eligibility for reperfusion therapy?",
    "options": {
      "A": "The NIH Stroke Scale cannot be scored without a witnessed onset time",
      "B": "Wake-up strokes are always classified as stroke mimics rather than true infarcts",
      "C": "Non-contrast CT cannot be performed in patients with an unknown exact onset time",
      "D": "Time last known well, not time of symptom discovery, anchors the treatment window"
    },
    "answer": "D",
    "explanation": "Eligibility for thrombolysis and thrombectomy is determined by the time last known well, so an unwitnessed overnight onset anchors the window to bedtime, substantially narrowing or eliminating eligibility, making A correct. Wake-up strokes are still true strokes requiring urgent workup, not automatically mimics, so The choice “wake-up strokes are always classified as stroke mimics rather than true infarcts” is wrong. Non-contrast CT and NIHSS scoring do not depend on a precise witnessed onset time and can still be performed, so C and D are wrong.",
    "id": 252
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A patient with suspected acute ischemic stroke undergoes non-contrast CT of the head, which appears normal three hours after symptom onset. What is the correct interpretation of this finding?",
    "options": {
      "A": "The scan has excluded hemorrhage, but a normal CT does not exclude early ischemic infarction",
      "B": "A normal CT this early definitively rules out any acute ischemic stroke",
      "C": "The normal scan indicates the presentation most likely represents a stroke mimic",
      "D": "MRI is now unnecessary since CT has already confirmed the absence of infarct"
    },
    "answer": "A",
    "explanation": "Non-contrast CT is highly sensitive for hemorrhage but early ischemic change may be subtle or absent within the first few hours, so a normal scan is expected and does not rule out infarction, making A correct. Claiming the scan definitively excludes ischemic stroke misunderstands its purpose, so The choice “a normal ct this early definitively rules out any acute ischemic stroke” is wrong. A normal early CT does not favor a mimic diagnosis over true stroke, so The choice “the normal scan indicates the presentation most likely represents a stroke mimic” is wrong, and MRI remains more sensitive for confirming infarction later, so The choice “mri is now unnecessary since ct has already confirmed the absence of infarct” is wrong.",
    "id": 253
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 38-year-old woman presents with sudden left arm weakness and new left-sided neck pain after a recent chiropractic neck manipulation. Which mechanism should be specifically prioritized in her diagnostic workup given her age and history?",
    "options": {
      "A": "Large vessel atherosclerotic disease from longstanding traditional risk factors",
      "B": "Carotid or vertebral artery dissection related to recent neck manipulation",
      "C": "Cardioembolic stroke secondary to chronic atrial fibrillation",
      "D": "Lacunar infarct from longstanding poorly controlled hypertension"
    },
    "answer": "B",
    "explanation": "Neck pain following minor trauma or chiropractic manipulation in a younger stroke patient is a classic clue for arterial dissection, making A the priority consideration. Younger stroke patients are proportionally less likely to have large vessel atherosclerosis or atrial fibrillation-related cardioembolism, which dominate older populations, so B and C are less likely. Lacunar disease is also driven by longstanding hypertension and diabetes typical of older patients and does not explain the neck pain history, so The choice “lacunar infarct from longstanding poorly controlled hypertension” is wrong.",
    "id": 254
  },
  {
    "chapter": 27,
    "domain": "Neurology",
    "question": "A 60-year-old man's right arm weakness and slurred speech resolve completely within 30 minutes, and brain imaging shows no infarct. He is discharged with a plan to follow up with his primary doctor in three weeks. What is the major error in this management plan?",
    "options": {
      "A": "TIA carries high short-term stroke risk that is most concentrated in the first 48 hours",
      "B": "TIA is a benign, self-limited event that requires no further diagnostic evaluation",
      "C": "Resolution without imaging findings confirms the episode was a functional disorder",
      "D": "Outpatient follow-up in several weeks is the guideline-recommended standard for TIA"
    },
    "answer": "A",
    "explanation": "TIA carries a substantial risk of subsequent completed stroke that is heavily front-loaded within the first 48 hours, so delaying evaluation for weeks is a dangerous error, making A correct. TIA is not benign and requires prompt structured evaluation, contradicting B. Resolution of symptoms without an infarct on imaging is the defining feature of TIA itself, not evidence of a functional disorder, so The choice “resolution without imaging findings confirms the episode was a functional disorder” is wrong, and delayed follow-up is not the recommended urgent evaluation pathway, so The choice “outpatient follow-up in several weeks is the guideline-recommended standard for tia” is wrong.",
    "id": 255
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 34-year-old man has a witnessed generalized tonic-clonic seizure. He has no fever, no focal deficit, and a normal glucose. He mentions he stopped drinking alcohol three days ago after years of heavy daily use. Which category best describes this seizure?",
    "options": {
      "A": "Psychogenic non-epileptic seizure, because psychological stress alone explains episodes without true seizure activity",
      "B": "Unprovoked seizure, because no clear precipitant or metabolic trigger accounts for this event",
      "C": "Provoked seizure, because withdrawal typically produces seizures within one to two days of cessation",
      "D": "Convulsive syncope, because transient global cerebral hypoperfusion explains the loss of consciousness"
    },
    "answer": "C",
    "explanation": "Alcohol withdrawal seizures are a classic provoked (acute symptomatic) cause, typically occurring within one to two days of cessation, matching this timeline. One of the other choices is wrong because provoked seizures are managed by treating the precipitant, not by reflexive long-term drug therapy. Another choice is wrong because PNES lacks a true electrical discharge and is not defined by withdrawal timing. The remaining choice is wrong because syncope is caused by hypoperfusion with a brief prodrome, not by a toxic-metabolic precipitant like withdrawal.",
    "id": 256
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 68-year-old man has a first seizure. Head CT in the emergency department is normal. Which next step best reflects the recommended diagnostic pathway for a first unprovoked seizure?",
    "options": {
      "A": "Reassure the patient that a normal CT excludes a structural cause",
      "B": "Obtain outpatient or inpatient MRI brain because CT misses many epileptogenic lesions",
      "C": "Defer all further imaging since CT already ruled out hemorrhage",
      "D": "Proceed directly to video-EEG monitoring without conventional imaging"
    },
    "answer": "B",
    "explanation": "MRI, ideally with an epilepsy protocol, is preferred as the definitive study because it detects subtler lesions like mesial temporal sclerosis, small cortical dysplasias, and low-grade tumors that CT cannot visualize. One of the other choices is wrong because a normal CT does not exclude a structural epileptogenic lesion. Another choice is wrong because CT alone is considered insufficient for completing the structural workup. The remaining choice is wrong because video-EEG is reserved for cases where the epilepsy-versus-mimic distinction remains uncertain, not as a routine substitute for imaging.",
    "id": 257
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 22-year-old woman has a brief episode of asymmetric limb jerking lasting a few seconds after standing quickly in a hot room. Witnesses describe pallor and lightheadedness beforehand, and she is fully alert within one minute. What is the most likely explanation?",
    "options": {
      "A": "Convulsive syncope from transient global cerebral hypoperfusion",
      "B": "Generalized tonic-clonic epileptic seizure from a structural lesion",
      "C": "Psychogenic non-epileptic seizure related to functional neurological disorder",
      "D": "Focal seizure with rapid secondary generalization and prolonged confusion"
    },
    "answer": "A",
    "explanation": "The preceding prodrome of lightheadedness and pallor, brief asynchronous jerking, and rapid return to baseline alertness are classic features distinguishing convulsive syncope from true epilepsy. One of the other choices is wrong because true generalized seizures produce synchronous rhythmic movements followed by a prolonged post-ictal period, not rapid recovery. Another choice is wrong because PNES movements are typically non-stereotyped and prolonged rather than brief and prodrome-driven. The remaining choice is wrong because focal seizures produce a gradually clearing post-ictal deficit, which is absent here.",
    "id": 258
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 45-year-old woman with long-standing drug-refractory 'seizures' is found on video-EEG to have events without any correlating epileptiform discharge, consistent with psychogenic non-epileptic seizures. How should the clinician frame this diagnosis with the patient?",
    "options": {
      "A": "As a diagnosis requiring no further neurologic follow-up or monitoring",
      "B": "As proof that her prior symptoms were consciously fabricated for attention",
      "C": "As definitive exclusion of any possible future epileptic seizure activity",
      "D": "As a real, treatable neurologic condition warranting psychotherapy-based treatment"
    },
    "answer": "D",
    "explanation": "PNES is a genuine, disabling functional neurological disorder that should be communicated as real and treatable, typically with cognitive behavioral therapy, not as fabrication. One of the other choices is wrong because PNES is not malingering and episodes are involuntary. Another choice is wrong because PNES and epilepsy frequently coexist, so a PNES diagnosis never excludes epilepsy. The remaining choice is wrong because ongoing vigilance for breakthrough true seizures remains warranted even after a PNES diagnosis is established.",
    "id": 259
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 29-year-old-pregnant woman at 34 weeks gestation develops a witnessed generalized convulsion and is found to be hypertensive. What is the most appropriate immediate diagnostic assumption and action?",
    "options": {
      "A": "Treat as eclampsia until proven otherwise, with urgent blood pressure control and magnesium sulfate",
      "B": "Treat as simple febrile seizure and observe without further intervention",
      "C": "Assume genetic generalized epilepsy and arrange outpatient EEG follow-up",
      "D": "Assume convulsive syncope and discharge once she returns to baseline"
    },
    "answer": "A",
    "explanation": "Seizure with hypertension in a pregnant patient beyond twenty weeks gestation should be treated as eclampsia until proven otherwise, given the urgent maternal and fetal risks requiring blood pressure control and magnesium sulfate. One of the other choices is wrong because febrile seizure is a pediatric entity unrelated to pregnancy-associated hypertension. Another choice is wrong because genetic epilepsy syndromes are not the priority concern in this acute hypertensive presentation. The remaining choice is wrong because syncope does not explain the seizure activity in the setting of new hypertension in pregnancy.",
    "id": 260
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 75-year-old man has a first witnessed generalized seizure with no fever and a normal basic metabolic panel. His CT head is unremarkable. Which statement about his subsequent workup and etiology is most accurate?",
    "options": {
      "A": "His presentation most likely reflects an idiopathic genetic epilepsy syndrome typical of this age",
      "B": "A structural cause such as tumor or cerebrovascular disease is relatively likely and warrants thorough MRI evaluation",
      "C": "No further imaging is warranted since young and old adults share identical seizure etiologies",
      "D": "His normal CT and metabolic panel together are sufficient to exclude a structural cause"
    },
    "answer": "B",
    "explanation": "First seizures in older adults are disproportionately caused by cerebrovascular disease, tumors, and neurodegenerative disease, so a structural cause should be assumed relatively likely until proven otherwise, warranting thorough MRI. One of the other choices is wrong because genetic epilepsy syndromes typically present in childhood or adolescence, not late adulthood. Another choice is wrong because etiology differs substantially by age, with structural causes far more common in older patients. The remaining choice is wrong because CT lacks sensitivity for many epileptogenic lesions regardless of metabolic panel results.",
    "id": 261
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 40-year-old man has a witnessed seizure with asymmetric right-arm jerking followed by transient right-sided weakness lasting 45 minutes that then fully resolves. What is the most appropriate interpretation and next step?",
    "options": {
      "A": "This is reassuring evidence that no further evaluation for structural cause is needed",
      "B": "This is definitely a permanent stroke and requires immediate thrombolysis",
      "C": "This is convulsive syncope and requires no further neurologic workup",
      "D": "This is likely Todd's paralysis, and imaging should still be pursued to exclude a structural lesion"
    },
    "answer": "D",
    "explanation": "Todd's paralysis is an expected, self-limited post-ictal phenomenon following focal-onset seizure activity, but its presence should heighten rather than lower suspicion for an underlying structural lesion, prompting imaging. One of the other choices is wrong because Todd's paralysis is transient and resolves, unlike a completed stroke. Another choice is wrong because the focal motor findings and post-ictal deficit are inconsistent with syncope. The remaining choice is wrong because focal onset is itself a red flag demanding urgent neuroimaging, not reassurance.",
    "id": 262
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A patient's routine EEG obtained the day after a well-witnessed, clinically convincing generalized tonic-clonic seizure returns entirely normal. How should this result be interpreted?",
    "options": {
      "A": "It indicates no further diagnostic testing of any kind is required",
      "B": "It definitively rules out epilepsy and confirms the event was a mimic",
      "C": "It confirms the episode was psychogenic non-epileptic in nature",
      "D": "It does not exclude epilepsy, since a single routine EEG has limited sensitivity for epileptiform activity"
    },
    "answer": "D",
    "explanation": "A single routine EEG has imperfect sensitivity, and a substantial proportion of patients with true epilepsy have a normal first EEG, so it should never be used to dismiss a convincing clinical event. One of the other choices is wrong because a normal EEG cannot definitively exclude epilepsy given this known limitation. Another choice is wrong because a normal EEG does not establish a psychogenic etiology, which requires video-EEG correlation. The remaining choice is wrong because further workup, including imaging and possibly repeat or prolonged EEG, remains indicated.",
    "id": 263
  },
  {
    "chapter": 28,
    "domain": "Neurology",
    "question": "A 50-year-old woman reports a two-minute episode of visual shimmering that gradually intensified and spread over about ten minutes, followed by a throbbing headache and mild confusion. Which feature most helps distinguish this from a focal epileptic seizure?",
    "options": {
      "A": "The presence of confusion, because confusion never occurs with migraine aura",
      "B": "The presence of any headache, because headaches never occur after epileptic seizures",
      "C": "The slow minutes-long march of symptoms, typical of migrainous aura rather than epileptic spread",
      "D": "The occurrence of visual symptoms, because visual phenomena never occur in seizures"
    },
    "answer": "C",
    "explanation": "Migrainous aura characteristically spreads slowly over minutes, whereas an epileptic aura marches rapidly over seconds, making the timeline the key distinguishing feature described in the chapter. One of the other choices is wrong because post-ictal headache can occur after true seizures as well. Another choice is wrong because migraine with aura can be accompanied by confusion, so its presence alone is not discriminating. The remaining choice is wrong because visual auras can also occur in focal seizures, so the symptom type alone does not distinguish the two conditions.",
    "id": 264
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A 68-year-old man has a hemoglobin of 9.8 g/dL with MCV 72 fL found incidentally. Which next step best reflects the recommended diagnostic sequence?",
    "options": {
      "A": "Confirm iron deficiency with iron studies, then investigate for an occult GI source",
      "B": "Order hemoglobin electrophoresis before any iron studies are obtained",
      "C": "Start empiric oral iron and recheck hemoglobin in three months",
      "D": "Refer directly for bone marrow biopsy given the microcytic anemia"
    },
    "answer": "A",
    "explanation": "Microcytic anemia in an older adult should never be treated empirically; the chapter stresses confirming the mechanism with iron studies before committing to treatment, then pursuing source identification, especially for occult GI malignancy. One of the other choices risks masking a treatable cancer by normalizing hemoglobin without investigation. Another choice skips confirming iron deficiency first and jumps to a thalassemia-specific test out of sequence. The remaining choice is not indicated for isolated microcytic anemia without other cytopenias suggesting marrow failure.",
    "id": 265
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A 45-year-old woman with rheumatoid arthritis has a normal ferritin but is suspected to also have true iron deficiency. Which test is least affected by inflammation and helps clarify this combined picture?",
    "options": {
      "A": "Serum ferritin repeated on a different day of the week",
      "B": "Soluble transferrin receptor, which rises specifically in iron-deficient erythropoiesis",
      "C": "Total iron-binding capacity measured alone without transferrin saturation",
      "D": "Peripheral smear review for basophilic stippling and target cells"
    },
    "answer": "B",
    "explanation": "The chapter explains that ferritin, an acute phase reactant, can be falsely normal or elevated with inflammation, and that soluble transferrin receptor is less affected by inflammation and rises in true iron deficiency, aiding discrimination. Repeating ferritin (A) does not resolve the inflammatory confounding. TIBC alone (C) is less specific than sTfR in this exact clinical scenario. Smear findings (D) suggest thalassemia rather than distinguishing iron deficiency from anemia of inflammation.",
    "id": 266
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A patient develops acute massive GI hemorrhage over several hours. What is the expected MCV pattern at initial presentation, and why?",
    "options": {
      "A": "Macrocytic, because reticulocytosis develops immediately after acute blood loss",
      "B": "Microcytic, because acute bleeding depletes iron stores within hours",
      "C": "Normocytic, because compensatory reticulocytosis has not yet had time to develop",
      "D": "Markedly elevated MCV, because hemodynamic instability directly enlarges red cells"
    },
    "answer": "C",
    "explanation": "The chapter explains that acute blood loss produces a normocytic anemia in its earliest hours because lost red cells are of normal size and compensatory reticulocytosis, which would raise MCV, takes one to several days to develop. Macrocytic is wrong because reticulocytosis is not immediate. Microcytic is incorrect because acute hemorrhage does not deplete iron stores rapidly enough to cause microcytosis within hours. Markedly elevated MCV describes no real physiologic mechanism linking hemodynamics directly to red cell size.",
    "id": 267
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A 74-year-old man has unexplained macrocytic anemia with normal B12, folate, and thyroid studies. What should be strongly considered next?",
    "options": {
      "A": "Myelodysplastic syndrome, given his age and unexplained macrocytosis",
      "B": "Reassurance, since the standard nutritional workup is now complete",
      "C": "Empiric B12 injections despite the normal serum B12 level",
      "D": "Repeat CBC in one year without further evaluation"
    },
    "answer": "A",
    "explanation": "The chapter emphasizes that MDS becomes more common with age and should be considered when macrocytic anemia remains unexplained after excluding B12, folate, thyroid, and alcohol causes, warranting smear review and possible hematology referral. One of the other choices reflects the exact diagnostic closure error the chapter warns against. Another choice is not supported since B12 deficiency has already been excluded. The remaining choice delays necessary evaluation of a potentially serious clonal marrow disorder.",
    "id": 268
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A patient with chronic iron deficiency anemia has a hemoglobin of 6.5 g/dL but appears clinically stable with mild fatigue. What physiologic mechanism best explains this tolerance?",
    "options": {
      "A": "Transient leukocytosis improving peripheral tissue oxygen delivery",
      "B": "Immediate compensatory increase in bone marrow reticulocyte output within hours",
      "C": "Rapid renal erythropoietin surge correcting the hemoglobin acutely",
      "D": "Increased 2,3-DPG shifting the oxygen dissociation curve rightward over time"
    },
    "answer": "D",
    "explanation": "The chapter describes increased 2,3-DPG as a key adaptation that develops over days to weeks, shifting the dissociation curve rightward and improving peripheral oxygen unloading, alongside increased cardiac output and plasma volume. One of the other choices describes a reticulocyte response that addresses red cell number, not oxygen delivery efficiency, and occurs over days rather than hours. Another choice mischaracterizes erythropoietin's role as slow-acting rather than acute. The remaining choice describes an irrelevant mechanism not discussed as compensatory for anemia.",
    "id": 269
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A 55-year-old man has anemia, leukopenia, and thrombocytopenia discovered on routine labs. Which approach is most appropriate?",
    "options": {
      "A": "Attribute the findings to a single benign nutritional deficiency and treat empirically",
      "B": "Start empiric broad-spectrum antibiotics assuming an occult infectious process",
      "C": "Repeat the CBC in six months since isolated cytopenias are usually benign",
      "D": "Refer for hematology evaluation and consider bone marrow biopsy given pancytopenia"
    },
    "answer": "D",
    "explanation": "Pancytopenia is a red flag for a primary bone marrow process such as aplastic anemia, MDS, or marrow infiltration, and the chapter states it should prompt hematology referral and consideration of bone marrow biopsy rather than outpatient reassurance. One of the other choices ignores the multiple cytopenias that argue against a single benign cause. Another choice delays urgent evaluation of a potentially serious marrow disorder. The remaining choice is unsupported since no infectious etiology is described in this scenario.",
    "id": 270
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A patient has anemia with an elevated reticulocyte count, elevated LDH, low haptoglobin, and elevated indirect bilirubin. Which mechanism does this pattern indicate?",
    "options": {
      "A": "Iron deficiency, with inadequate marrow response to chronic blood loss",
      "B": "Hemolysis, with the marrow appropriately compensating for red cell destruction",
      "C": "Anemia of inflammation, with hepcidin-mediated iron sequestration",
      "D": "Myelodysplastic syndrome, with ineffective clonal erythropoiesis"
    },
    "answer": "B",
    "explanation": "The chapter states that elevated LDH, low haptoglobin, and elevated indirect bilirubin alongside an elevated reticulocyte count strongly suggest hemolysis, with the marrow working normally but losing ground to red cell destruction. Iron deficiency is inconsistent because iron deficiency is an underproduction state with a low, not elevated, reticulocyte response. Another choice also produces an underproduction picture rather than reticulocytosis. The remaining choice typically presents with an inappropriately low reticulocyte response reflecting ineffective, not compensatory, erythropoiesis.",
    "id": 271
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A patient of Mediterranean descent has a mild anemia with a disproportionately low MCV of 62 fL, normal iron studies, and an elevated red cell count. What diagnosis is most likely?",
    "options": {
      "A": "Thalassemia trait, suggested by mismatch between MCV and anemia severity",
      "B": "Iron deficiency anemia, given the markedly reduced MCV on the CBC",
      "C": "Sideroblastic anemia, given defective mitochondrial heme synthesis",
      "D": "Anemia of chronic disease, given longstanding inflammatory iron restriction"
    },
    "answer": "A",
    "explanation": "The chapter notes thalassemia trait often shows a disproportionately low MCV relative to mild anemia, with normal or elevated red cell count and normal iron studies, distinguishing it from iron deficiency. One of the other choices is excluded by the normal iron studies described. Another choice requires ringed sideroblasts on marrow iron stain, not suggested here. The remaining choice typically produces a milder microcytosis driven by inflammation, not the ethnicity-linked pattern described.",
    "id": 272
  },
  {
    "chapter": 29,
    "domain": "Hematology",
    "question": "A 60-year-old woman with confirmed iron deficiency anemia and no history of menorrhagia or known bleeding source undergoes evaluation. Which next step is the standard of care?",
    "options": {
      "A": "Hemoglobin electrophoresis to exclude an underlying hemoglobinopathy",
      "B": "Oral iron supplementation alone with reassessment in six months",
      "C": "Bidirectional endoscopy to exclude colorectal and upper GI malignancy",
      "D": "Bone marrow biopsy to exclude myelodysplastic syndrome directly"
    },
    "answer": "C",
    "explanation": "The chapter identifies bidirectional endoscopy as the standard evaluation for confirmed iron deficiency anemia in an adult without an obvious alternative source, given the imperative to exclude GI malignancy and other structural lesions. One of the other choices repeats the dangerous reflexive-treatment error the chapter explicitly warns against. Another choice is used when thalassemia is suspected, not for confirmed iron deficiency without such suspicion. The remaining choice is reserved for cytopenias or marrow-failure concerns, not isolated confirmed iron deficiency anemia.",
    "id": 273
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A 24-year-old presents with bulky bilateral cervical lymphadenopathy, fatigue, pharyngitis, and splenomegaly. Which single next step best fits the classic presentation described?",
    "options": {
      "A": "Order CT chest, abdomen, and pelvis for occult malignancy",
      "B": "Proceed directly to excisional biopsy given the bulky nodes",
      "C": "Order heterophile antibody or EBV serology to confirm mononucleosis",
      "D": "Start empiric antibiotics for suspected bacterial lymphadenitis"
    },
    "answer": "C",
    "explanation": "The bilateral cervical adenopathy, pharyngitis, fatigue, and splenomegaly in a young adult is the classic picture of infectious mononucleosis, so targeted serologic testing is the appropriate next step rather than invasive or empiric measures. Biopsy is unwarranted because bulky bilateral nodes in this classic viral syndrome should not trigger premature alarm. CT imaging is reserved for generalized adenopathy with concerning features or malignancy suspicion, not a textbook mononucleosis picture. Empiric antibiotics are inappropriate because this presentation reflects a viral, not bacterial, process.",
    "id": 274
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A 55-year-old man is found to have a firm left supraclavicular lymph node on routine exam, with no other symptoms. What is the most appropriate management approach?",
    "options": {
      "A": "Reassure the patient and schedule reassessment in four weeks",
      "B": "Recommend fine-needle aspiration alone as the definitive test",
      "C": "Obtain monospot testing since viral causes are most likely",
      "D": "Pursue biopsy or expedited imaging given the nodal location"
    },
    "answer": "D",
    "explanation": "Supraclavicular lymphadenopathy, especially left-sided Virchow's node, carries a disproportionately high pretest probability of malignancy and warrants a low threshold for biopsy or expedited workup regardless of how benign the node feels. Watchful waiting is inappropriate because this anatomic location independently accelerates the pace of evaluation rather than allowing observation. Monospot testing does not fit, since viral mononucleosis does not classically present with an isolated supraclavicular node. Fine-needle aspiration alone is discouraged when malignancy is genuinely suspected because it lacks architectural detail needed to exclude lymphoma. ",
    "id": 275
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A 68-year-old woman has painless, matted axillary and inguinal nodes persisting for six weeks, plus drenching night sweats and 12% weight loss. What should occur next?",
    "options": {
      "A": "Proceed to excisional lymph node biopsy for tissue diagnosis",
      "B": "Continue watchful observation for another four-week interval",
      "C": "Order Bartonella serology given likely cat-scratch exposure history",
      "D": "Repeat physical exam alone without further laboratory testing"
    },
    "answer": "A",
    "explanation": "Generalized matted nodes persisting beyond four weeks combined with B symptoms are cumulative red flags that should prompt tissue diagnosis via excisional biopsy rather than continued observation. Extending observation is wrong because these features have already exceeded the standard threshold that should trigger escalation. Bartonella serology is not indicated absent a cat exposure history, and matted generalized nodes with B symptoms are far more consistent with malignancy than cat-scratch disease. Exam alone is insufficient because systemic features mandate laboratory and tissue workup, not observation. ",
    "id": 276
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "An asymptomatic 40-year-old with a preserved sense of well-being has generalized, nontender, rubbery lymphadenopathy discovered when a routine CBC shows marked lymphocytosis. Which diagnosis is most likely?",
    "options": {
      "A": "Acute bacterial lymphadenitis from an undetected regional skin infection",
      "B": "Chronic lymphocytic leukemia found incidentally on routine bloodwork",
      "C": "Cat-scratch disease following recent exposure to a kitten",
      "D": "Drug-induced lymphadenopathy from a newly started anticonvulsant"
    },
    "answer": "B",
    "explanation": "Generalized nontender rubbery adenopathy with lymphocytosis and preserved well-being in an older adult is the classic presentation of chronic lymphocytic leukemia, often found incidentally on a routine CBC. Bacterial lymphadenitis is typically localized and tender, not generalized and painless. Cat-scratch disease produces subacute tender regional adenopathy after a scratch, not generalized nontender nodes with lymphocytosis. Drug-induced lymphadenopathy requires a temporal link to a new medication, which is not described here. ",
    "id": 277
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A patient with epilepsy started on phenytoin three weeks ago develops generalized lymphadenopathy, fever, rash, and eosinophilia. Which feature should most specifically raise suspicion for a drug-induced etiology?",
    "options": {
      "A": "The patient's age and known seizure disorder diagnosis history",
      "B": "The presence of firm, rubbery, painless lymph nodes on exam",
      "C": "The finding of hepatosplenomegaly accompanying the lymphadenopathy",
      "D": "The temporal relationship between the new medication and adenopathy onset"
    },
    "answer": "D",
    "explanation": "Drug-induced lymphadenopathy, classically from phenytoin, is recognized by a temporal relationship between a newly started medication and onset of adenopathy, sometimes with DRESS features like fever, rash, and eosinophilia. Firm rubbery nodes are nonspecific and can be seen in lymphoma, not uniquely drug reactions. Hepatosplenomegaly is a systemic red flag but does not distinguish drug etiology from other systemic causes. Age and seizure history alone do not establish causation without the temporal medication link. ",
    "id": 278
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A 30-year-old develops a tender, subacute epitrochlear lymph node three weeks after adopting a kitten that scratched her forearm. What is the most likely diagnosis?",
    "options": {
      "A": "Hodgkin lymphoma presenting with contiguous nodal spread",
      "B": "Tuberculous lymphadenitis from recent endemic travel exposure",
      "C": "Cat-scratch disease caused by Bartonella henselae infection",
      "D": "Sarcoidosis presenting with peripheral lymphadenopathy findings"
    },
    "answer": "C",
    "explanation": "A tender regional node in the epitrochlear or axillary distribution developing one to three weeks after a kitten scratch is the classic presentation of cat-scratch disease from Bartonella henselae. Tuberculous lymphadenitis typically produces matted, painless cervical nodes rather than a tender epitrochlear node after a scratch. Hodgkin lymphoma presents with painless, firm, rubbery nodes rather than a tender node tied to an exposure history. Sarcoidosis classically involves bilateral hilar or mediastinal adenopathy, not a tender extremity node following a scratch. ",
    "id": 279
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A patient with concerning B symptoms and a firm, enlarging cervical node undergoes fine-needle aspiration that returns nondiagnostic cytology. What is the most appropriate next step?",
    "options": {
      "A": "Repeat fine-needle aspiration of the same node for confirmation",
      "B": "Accept the nondiagnostic FNA as sufficient to exclude lymphoma",
      "C": "Proceed to excisional biopsy to assess nodal architecture directly",
      "D": "Resume watchful observation since cytology showed no malignant cells"
    },
    "answer": "C",
    "explanation": "Because FNA cannot assess architecture and can miss or misclassify lymphoma, a nondiagnostic result in a patient with genuine red flags should prompt excisional biopsy rather than acceptance as a definitive negative. Accepting the FNA as sufficient is the classic diagnostic trap described in the chapter and risks delayed lymphoma diagnosis. Repeating FNA does not resolve the fundamental architectural limitation of the technique. Resuming observation ignores the persistent red flag features that already warrant tissue diagnosis. ",
    "id": 280
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A 45-year-old with well-controlled HIV infection has stable, generalized, nontender lymphadenopathy without fever, weight loss, or opportunistic symptoms. How should this finding be interpreted?",
    "options": {
      "A": "As drug-induced lymphadenopathy from antiretroviral therapy initiation",
      "B": "As evidence of an aggressive HIV-associated non-Hodgkin lymphoma process",
      "C": "As disseminated mycobacterial infection requiring urgent antimycobacterial therapy",
      "D": "As persistent generalized lymphadenopathy, a recognized direct HIV manifestation"
    },
    "answer": "D",
    "explanation": "Persistent generalized lymphadenopathy is a recognized direct manifestation of chronic HIV infection itself, occurring independent of any secondary opportunistic or malignant process, particularly when infection is well controlled. Aggressive lymphoma would typically present with progressive nodes, B symptoms, or other concerning features rather than a stable nontender pattern. Disseminated mycobacterial infection would be expected to produce systemic symptoms, not an isolated stable finding. While antiretrovirals can rarely cause reactions, this stable chronic pattern in well-controlled HIV is the classic described syndrome rather than a drug effect. ",
    "id": 281
  },
  {
    "chapter": 30,
    "domain": "Hematology",
    "question": "A chest CT obtained for an unrelated cough incidentally shows a single 6mm mediastinal lymph node, with no prior imaging available and no systemic symptoms. What is the most appropriate approach?",
    "options": {
      "A": "Urgent PET-CT staging to exclude occult mediastinal lymphoma",
      "B": "Immediate excisional biopsy of the incidentally discovered node",
      "C": "No further workup needed given small size and lack of symptoms",
      "D": "Empiric antituberculous therapy pending confirmatory tissue diagnosis"
    },
    "answer": "C",
    "explanation": "A small node under a centimeter, in an asymptomatic patient with no risk factors and no comparison imaging showing progression, generally does not require further workup according to the described incidental-finding reasoning. Immediate biopsy is excessive for a small, isolated, asymptomatic finding without concerning distribution or context. PET-CT staging is not indicated without clinical suspicion of malignancy or B symptoms. Empiric antituberculous therapy is never appropriate without confirmed diagnosis or supporting exposure history. ",
    "id": 282
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A 68-year-old man presents with an acutely hot, swollen, exquisitely tender right knee and fever. He has a known history of gout. What is the single most appropriate next step?",
    "options": {
      "A": "Start empiric colchicine and reassess symptoms in one week",
      "B": "Obtain plain radiographs before deciding on further management",
      "C": "Perform arthrocentesis for cell count, Gram stain, culture, and crystals",
      "D": "Check serum uric acid level to confirm a gout flare"
    },
    "answer": "C",
    "explanation": "Regardless of a prior gout history, an acutely inflamed joint must be evaluated with arthrocentesis to exclude septic arthritis before empiric treatment, because prior joint disease does not protect against infection. Starting colchicine empirically risks missing a concurrent septic joint and delaying source control. Radiographs are low-yield in acute monoarthritis and do not exclude infection. Serum urate is unreliable during acute flares and can be normal or low, so it cannot confirm or exclude gout and does not address the urgent concern for infection.",
    "id": 283
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A 24-year-old sexually active woman presents with migratory joint pain, wrist tenosynovitis, and a few pustules on her fingers, without one clearly swollen joint. Which diagnosis best fits this presentation?",
    "options": {
      "A": "Early rheumatoid arthritis presenting with symmetric small-joint pain",
      "B": "Disseminated gonococcal infection presenting with its classic triad",
      "C": "Reactive arthritis following a recent gastrointestinal infection",
      "D": "Acute viral arthritis from parvovirus B19 infection"
    },
    "answer": "B",
    "explanation": "Migratory polyarthralgia, tenosynovitis, and a sparse pustular rash form the classic triad of disseminated gonococcal infection, which often lacks one dramatically swollen joint. Rheumatoid arthritis is typically symmetric and chronic rather than migratory with a pustular rash. Reactive arthritis usually follows diarrheal or genitourinary infection and causes asymmetric lower-extremity oligoarthritis, not tenosynovitis with pustules. Viral arthritis from parvovirus typically causes symmetric small-joint polyarthritis without a pustular rash or tenosynovitis.",
    "id": 284
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "Synovial fluid analysis under polarized light shows needle-shaped crystals that appear yellow when parallel to the red compensator axis. Which condition does this finding indicate?",
    "options": {
      "A": "Pseudogout from positively birefringent calcium pyrophosphate crystals",
      "B": "Gout from negatively birefringent monosodium urate crystals",
      "C": "Septic arthritis from bacterial seeding of the joint space",
      "D": "Osteoarthritis from mechanical cartilage breakdown over time"
    },
    "answer": "B",
    "explanation": "Needle-shaped, negatively birefringent crystals that appear yellow when parallel to the compensator axis are diagnostic of monosodium urate crystals, confirming gout. Pseudogout instead shows rhomboid-shaped, positively birefringent crystals that appear blue in the same orientation. Septic arthritis is diagnosed by Gram stain and culture rather than crystal morphology, though crystals and infection can coexist. Osteoarthritis produces non-inflammatory fluid without any crystal deposition.",
    "id": 285
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A 55-year-old woman has symmetric pain and swelling of the metacarpophalangeal and proximal interphalangeal joints and wrists, with morning stiffness lasting over an hour. The distal interphalangeal joints are spared. Which diagnosis is most likely?",
    "options": {
      "A": "Osteoarthritis affecting the small joints of the hands",
      "B": "Psoriatic arthritis involving the distal interphalangeal joints",
      "C": "Rheumatoid arthritis with its characteristic joint distribution",
      "D": "Gout affecting multiple joints simultaneously in the hands"
    },
    "answer": "C",
    "explanation": "Symmetric involvement of the MCP and PIP joints and wrists with sparing of the DIP joints and prolonged morning stiffness over an hour is the classic pattern of rheumatoid arthritis. Osteoarthritis characteristically affects the DIP and first carpometacarpal joints with only brief morning stiffness under thirty minutes, unlike this presentation. Psoriatic arthritis often does involve the DIP joints and tends to be asymmetric, which does not match this symmetric, DIP-sparing pattern. Gout typically presents as monoarticular disease, classically at the first MTP joint, not as this symmetric hand polyarthritis.",
    "id": 286
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A patient with a total knee prosthesis develops mild new pain and subjective looseness in the joint without dramatic warmth or effusion. What is the most appropriate management approach?",
    "options": {
      "A": "Routine outpatient follow-up since symptoms are mild and indolent",
      "B": "Early orthopedic consultation because prosthetic infection can present indolently",
      "C": "Empiric oral antibiotics without arthrocentesis or specialist input",
      "D": "Reassurance and physical therapy for suspected mechanical wear"
    },
    "answer": "B",
    "explanation": "Prosthetic joint infection can present indolently with mild pain and loosening rather than florid warmth and effusion, so this scenario warrants early orthopedic consultation for possible debridement or component exchange alongside antimicrobial therapy. Routine outpatient follow-up risks missing an infection that requires surgical source control. Empiric antibiotics without arthrocentesis or specialist involvement bypasses necessary diagnostic fluid analysis and surgical planning. Attributing the findings to mechanical wear alone ignores the described concern for indolent prosthetic infection in this context.",
    "id": 287
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A 30-year-old man develops asymmetric lower-extremity oligoarthritis three weeks after an episode of diarrheal illness, along with conjunctivitis and urethritis. Which diagnosis best explains this presentation?",
    "options": {
      "A": "Acute flare of pre-existing rheumatoid arthritis symptoms",
      "B": "Psoriatic arthritis unmasked by systemic inflammatory stress",
      "C": "Disseminated gonococcal infection with reactive tenosynovitis",
      "D": "Reactive arthritis triggered by a preceding enteric infection"
    },
    "answer": "D",
    "explanation": "Asymmetric lower-extremity oligoarthritis following a gastrointestinal infection by one to four weeks, accompanied by conjunctivitis and urethritis, is the classic presentation of reactive arthritis. Psoriatic arthritis is not typically triggered by enteric infection and usually involves dactylitis and nail changes rather than conjunctivitis and urethritis. Disseminated gonococcal infection features migratory polyarthralgia and pustular rash rather than a post-diarrheal asymmetric oligoarthritis. A rheumatoid arthritis flare would occur in a patient with known pre-existing disease, not as a new presentation following enteric infection.",
    "id": 288
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "Synovial fluid analysis in an acutely inflamed knee shows a white blood cell count of 30,000/microliter with neutrophil predominance, and the Gram stain is negative. The patient has fever and risk factors for infection. What is the most appropriate next step?",
    "options": {
      "A": "Withhold antibiotics entirely because the Gram stain was negative",
      "B": "Diagnose crystal arthropathy definitively since counts are below 50,000",
      "C": "Repeat arthrocentesis immediately instead of starting any treatment",
      "D": "Start empiric broad-spectrum antibiotics pending culture results"
    },
    "answer": "D",
    "explanation": "An intermediate, ambiguous cell count with neutrophil predominance and a negative Gram stain does not rule out septic arthritis, since Gram stain sensitivity is imperfect and counts can be lower early in infection. Given meaningful clinical suspicion, empiric broad-spectrum antibiotics should be started pending culture, accepting the low cost of unnecessary treatment over the high cost of a missed septic joint. Withholding antibiotics based solely on a negative Gram stain risks undertreating infection. Declaring a definitive crystal arthropathy diagnosis ignores that crystals and infection can coexist and that counts alone are not conclusive.",
    "id": 289
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A 40-year-old woman presents with symmetric polyarthritis, a photosensitive facial rash, oral ulcers, and new proteinuria on urinalysis. Which underlying process should be most strongly suspected?",
    "options": {
      "A": "Systemic lupus erythematosus with multiorgan involvement",
      "B": "Osteoarthritis with an incidental unrelated skin eruption",
      "C": "Viral arthritis from a recent parvovirus B19 infection",
      "D": "Localized reactive arthritis following a genitourinary infection"
    },
    "answer": "A",
    "explanation": "Polyarthritis accompanied by a photosensitive malar rash, oral ulcers, and renal disease such as proteinuria points toward systemic lupus erythematosus, given its characteristic systemic features beyond the joints. Osteoarthritis is a degenerative, non-systemic process and would not explain rash, ulcers, or renal findings. Viral arthritis is typically self-limited and does not produce malar rash, oral ulcers, or renal disease. Reactive arthritis follows a genitourinary or enteric infection and presents with asymmetric oligoarthritis rather than these systemic autoimmune features.",
    "id": 290
  },
  {
    "chapter": 31,
    "domain": "Rheumatology",
    "question": "A clinician is teaching why joint pain differentials should be organized first by joint count rather than by disease category. Which statement best justifies this approach?",
    "options": {
      "A": "Because disease category is the first fact available at the bedside",
      "B": "Because laboratory results must always precede any clinical categorization",
      "C": "Because joint count is observable immediately and narrows mechanism efficiently",
      "D": "Because imaging findings determine joint count before history is taken"
    },
    "answer": "C",
    "explanation": "Joint count is observable within the first minute of the encounter simply by examining the patient, allowing the clinician to narrow toward mechanism from an observable finding rather than guessing among mechanisms first. Disease category (infectious, crystalline, autoimmune) is precisely the unknown the clinician is trying to determine, not an available starting fact. Laboratory results are not required before initial clinical categorization by joint count, which happens at the bedside. Imaging is not used to establish joint count, which is determined by physical examination, not radiographic findings.",
    "id": 291
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 68-year-old man with metastatic prostate cancer reports new, worsening back pain that is worse at night and not relieved by rest or position change. What is the most appropriate next step?",
    "options": {
      "A": "Reassure the patient and recommend a defined trial of conservative therapy",
      "B": "Obtain plain radiographs only, since fracture is the most likely cause",
      "C": "Refer to physical therapy after a six-week course of NSAIDs",
      "D": "Obtain MRI of the spine given concern for spinal metastasis or cord compression"
    },
    "answer": "D",
    "explanation": "Known malignancy with new, unrelenting, night-predominant back pain is a red flag for spinal metastasis and possible epidural cord compression, which requires urgent MRI given its superior soft-tissue resolution. One of the other choices ignores the red-flag pattern that should preclude routine conservative management. Another choice is wrong because plain films are best reserved for suspected fracture, not suspected malignancy with possible neurologic involvement. The remaining choice delays necessary emergent imaging in a patient with a clear can't-miss presentation.",
    "id": 292
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 35-year-old man reports nine months of low back pain that improves with activity, worsens with rest, and is accompanied by 45 minutes of morning stiffness. Which diagnosis best fits this pattern?",
    "options": {
      "A": "Axial spondyloarthritis presenting with inflammatory back pain",
      "B": "Mechanical low back pain from degenerative disc disease",
      "C": "Lumbar radiculopathy from an acute disc herniation",
      "D": "Vertebral compression fracture from osteoporosis"
    },
    "answer": "A",
    "explanation": "A young patient under 45 with chronic back pain that improves with activity, worsens with rest, and includes prolonged morning stiffness is the classic inflammatory pattern of axial spondyloarthritis. Mechanical pain instead worsens with activity and improves with rest, the opposite pattern described here. Radiculopathy would be expected to produce dermatomal leg pain rather than this stiffness-predominant axial pattern. Compression fracture is unlikely in a 35-year-old without a described trauma or osteoporosis risk factors.",
    "id": 293
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 45-year-old man with a history of injection drug use presents with several weeks of worsening back pain but no fever. What should guide the initial workup in this patient?",
    "options": {
      "A": "A standard six-week conservative trial identical to low-risk patients",
      "B": "Reassurance, since absence of fever makes osteomyelitis very unlikely",
      "C": "Immediate surgical consultation without any laboratory testing",
      "D": "A lower threshold for inflammatory markers and MRI due to elevated infection risk"
    },
    "answer": "D",
    "explanation": "Injection drug use markedly raises baseline risk for vertebral osteomyelitis and epidural abscess via hematogenous seeding, and fever may be absent or the history unreliable in this population, so the threshold for obtaining ESR, CRP, and MRI should be lower even without classic fever. One of the other choices incorrectly assumes fever must be present to suspect infection in this high-risk group. Another choice skips appropriate initial laboratory evaluation before escalating to surgery. The remaining choice fails to account for this patient's meaningfully different pretest probability of infection compared with the general back pain population.",
    "id": 294
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 55-year-old woman reports acute back pain radiating below the knee into the lateral foot, with mild weakness on great toe extension. Which nerve root is most likely involved?",
    "options": {
      "A": "L5 nerve root, based on the toe extension weakness described",
      "B": "S1 nerve root, based on the ankle reflex being intact",
      "C": "L4 nerve root, based on preserved ankle dorsiflexion strength",
      "D": "T12 nerve root, based on the described dermatomal pattern"
    },
    "answer": "A",
    "explanation": "Great toe extension weakness classically localizes to the L5 nerve root, matching the radicular pattern described in the vignette. S1 is more associated with ankle plantarflexion and the ankle reflex, not toe extension, making that option inconsistent with the finding. L4 corresponds to ankle dorsiflexion strength, which is not the deficit described here. T12 is a thoracic root not typically implicated in lumbar radiculopathy or this leg symptom pattern.",
    "id": 295
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 72-year-old woman on chronic corticosteroids develops sudden severe back pain after a mild coughing fit, with no other red-flag symptoms. What is the most appropriate initial imaging study?",
    "options": {
      "A": "Plain radiographs of the spine to evaluate for compression fracture",
      "B": "CT angiography of the abdomen to evaluate for aortic aneurysm",
      "C": "Emergent MRI of the spine to evaluate for cord compression",
      "D": "No imaging, followed by a defined trial of conservative therapy"
    },
    "answer": "A",
    "explanation": "In an older patient on chronic steroids with acute pain after trivial trauma like coughing, osteoporotic compression fracture is strongly suspected, and plain radiographs are a reasonable, low-cost, and adequately sensitive initial study for detecting vertebral height loss. MRI is reserved for cases with neurologic compromise or diagnostic uncertainty, not as the routine first test here. CT angiography targets aortic pathology, which is not suggested by this trauma-associated presentation. Skipping imaging entirely is inappropriate because minor trauma in an osteoporotic patient is itself a red flag warranting evaluation.",
    "id": 296
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 60-year-old man presents with acute back pain and is noted to have new urinary retention with overflow incontinence, but no saddle anesthesia or leg weakness on exam. What is the most appropriate management?",
    "options": {
      "A": "Outpatient urology referral since the classic triad is incomplete",
      "B": "Emergent MRI and surgical consultation based on this single red flag",
      "C": "Observation with repeat exam in 24 hours to watch for progression",
      "D": "Reassurance, since isolated urinary symptoms rarely indicate cord compromise"
    },
    "answer": "B",
    "explanation": "Cauda equina syndrome often develops incompletely, and urinary retention with overflow incontinence is a particularly specific and often earliest sign, so a single compelling red flag alone warrants emergent MRI and surgical evaluation rather than waiting for the full classic triad. Waiting for corroborating findings, as in the choice “Outpatient urology referral since the classic triad is incomplete” or C, risks delay during a narrow window when decompression can still prevent permanent injury. One of the other choices dismisses a finding the chapter specifically identifies as highly concerning even in isolation.",
    "id": 297
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 40-year-old otherwise healthy woman has three weeks of low back pain that worsens with bending and improves with rest, with no radiation below the knee and a normal neurologic exam. What is the most appropriate next step?",
    "options": {
      "A": "Lumbar spine MRI to identify the structural cause of her pain",
      "B": "Continued conservative management without imaging at this time",
      "C": "Referral for HLA-B27 testing and sacroiliac joint imaging",
      "D": "Erythrocyte sedimentation rate and blood cultures to exclude infection"
    },
    "answer": "B",
    "explanation": "This presentation is classic mechanical low back pain without red flags, and guidelines support continued conservative management for several weeks before imaging, since degenerative findings are common even in asymptomatic people and rarely change management. MRI is not indicated this early without red flags or a failed conservative trial, making that option premature. HLA-B27 and sacroiliac imaging are appropriate for suspected inflammatory back pain, which this activity-worsening pattern does not suggest. Inflammatory markers and cultures are reserved for suspected infection, and nothing here raises that concern.",
    "id": 298
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 58-year-old man with diabetes presents with several weeks of insidious, progressive back pain and low-grade fever. Which diagnosis should be most strongly suspected?",
    "options": {
      "A": "Neurogenic claudication from lumbar spinal stenosis",
      "B": "Mechanical low back pain exacerbated by poorly controlled diabetes",
      "C": "Vertebral osteomyelitis, given the immunosuppression and symptom pattern",
      "D": "Axial spondyloarthritis with a superimposed viral illness"
    },
    "answer": "C",
    "explanation": "Insidious, progressive pain with fever in an immunosuppressed patient such as one with diabetes is the classic pattern for vertebral osteomyelitis, which often presents subacutely rather than acutely, delaying recognition. Mechanical back pain does not typically cause fever or a progressive insidious course, making that option inconsistent with the findings. Neurogenic claudication presents with positional bilateral leg symptoms rather than fever and progressive axial pain. Axial spondyloarthritis is a chronic inflammatory condition of younger patients and would not explain fever or this acute-subacute infectious pattern.",
    "id": 299
  },
  {
    "chapter": 32,
    "domain": "Rheumatology",
    "question": "A 66-year-old man with vascular risk factors presents with new back pain that mimics musculoskeletal strain but is accompanied by a pulsatile abdominal mass. Which can't-miss diagnosis must be excluded?",
    "options": {
      "A": "Abdominal aortic aneurysm, given the risk factors and exam finding",
      "B": "Nephrolithiasis, given the possibility of referred flank pain",
      "C": "Acute pancreatitis, given its classic radiation pattern to the back",
      "D": "Lumbar facet joint arthropathy, given his age and presentation"
    },
    "answer": "A",
    "explanation": "A pulsatile abdominal mass with back pain in an older patient with vascular risk factors is a classic and dangerous presentation of abdominal aortic aneurysm, a can't-miss visceral mimic of musculoskeletal back pain. Nephrolithiasis typically presents with flank pain and does not produce a pulsatile abdominal mass. Pancreatitis causes back radiation but is not associated with a pulsatile mass and usually presents with epigastric pain. Facet arthropathy is a benign mechanical cause that would not explain a pulsatile mass, making it an unsafe assumption in this scenario.",
    "id": 300
  }
];
