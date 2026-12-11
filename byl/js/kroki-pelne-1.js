/* Pełne przepisy – śniadania. Klucz: nazwa przepisu z aplikacji albo numer posiłku z planu (x-…).
   Każdy przepis to lista kroków na 1 porcję; pozycje zaczynające się od 💡 to wskazówki. */
var KROKI_PELNE = KROKI_PELNE || {};
/* Nazwy posiłków z planu – kroki pokazujemy tylko, gdy numer wskazuje ten sam posiłek */
var KROKI_PELNE_NAZWY = {"x-breakfast-1":"Owsianka błyskawiczna na mleku z WPC + garść malin","x-breakfast-2":"Owsianka błyskawiczna na mleku z WPC + łyżka nasion chia","x-breakfast-3":"Owsianka błyskawiczna na mleku z WPC + kakao naturalne","x-breakfast-4":"Owsianka błyskawiczna na mleku z WPC + cynamon i jabłko","x-breakfast-5":"Owsianka błyskawiczna na mleku z WPC + 15g migdałów","x-breakfast-6":"Owsianka błyskawiczna na mleku z WPC + 20g rodzynek","x-breakfast-7":"Owsianka błyskawiczna na mleku z WPC + łyżeczka siemienia lnianego","x-breakfast-8":"Owsianka błyskawiczna na mleku z WPC + kiwi i mięta","x-breakfast-9":"Owsianka błyskawiczna na mleku z WPC + kawa z mlekiem 2%","x-breakfast-10":"Owsianka błyskawiczna na mleku z WPC + 2 kostki gorzkiej czekolady","x-breakfast-11":"Jajecznica na maśle z chlebem żytnim + garść malin","x-breakfast-12":"Jajecznica na maśle z chlebem żytnim + łyżka nasion chia","x-breakfast-13":"Jajecznica na maśle z chlebem żytnim + kakao naturalne","x-breakfast-14":"Jajecznica na maśle z chlebem żytnim + cynamon i jabłko","x-breakfast-15":"Jajecznica na maśle z chlebem żytnim + 15g migdałów","x-breakfast-16":"Jajecznica na maśle z chlebem żytnim + 20g rodzynek","x-breakfast-17":"Jajecznica na maśle z chlebem żytnim + łyżeczka siemienia lnianego","x-breakfast-18":"Jajecznica na maśle z chlebem żytnim + kiwi i mięta","x-breakfast-19":"Jajecznica na maśle z chlebem żytnim + kawa z mlekiem 2%","x-breakfast-20":"Jajecznica na maśle z chlebem żytnim + 2 kostki gorzkiej czekolady","x-breakfast-21":"Kanapki z szynką z piersi kurczaka i serem + garść malin","x-breakfast-22":"Kanapki z szynką z piersi kurczaka i serem + łyżka nasion chia","x-breakfast-23":"Kanapki z szynką z piersi kurczaka i serem + kakao naturalne","x-breakfast-24":"Kanapki z szynką z piersi kurczaka i serem + cynamon i jabłko","x-breakfast-25":"Kanapki z szynką z piersi kurczaka i serem + 15g migdałów","x-breakfast-26":"Kanapki z szynką z piersi kurczaka i serem + 20g rodzynek","x-breakfast-27":"Kanapki z szynką z piersi kurczaka i serem + łyżeczka siemienia lnianego","x-breakfast-28":"Kanapki z szynką z piersi kurczaka i serem + kiwi i mięta","x-breakfast-29":"Kanapki z szynką z piersi kurczaka i serem + kawa z mlekiem 2%","x-breakfast-30":"Kanapki z szynką z piersi kurczaka i serem + 2 kostki gorzkiej czekolady","x-breakfast-31":"Skyr z granolą orzechową i bananem + garść malin","x-breakfast-32":"Skyr z granolą orzechową i bananem + łyżka nasion chia","x-breakfast-33":"Skyr z granolą orzechową i bananem + kakao naturalne","x-breakfast-34":"Skyr z granolą orzechową i bananem + cynamon i jabłko","x-breakfast-35":"Skyr z granolą orzechową i bananem + 15g migdałów","x-breakfast-36":"Skyr z granolą orzechową i bananem + 20g rodzynek","x-breakfast-37":"Skyr z granolą orzechową i bananem + łyżeczka siemienia lnianego","x-breakfast-38":"Skyr z granolą orzechową i bananem + kiwi i mięta","x-breakfast-39":"Skyr z granolą orzechową i bananem + kawa z mlekiem 2%","x-breakfast-40":"Skyr z granolą orzechową i bananem + 2 kostki gorzkiej czekolady","x-breakfast-41":"Twaróg półtłusty na słodko z miodem i bułką + garść malin","x-breakfast-42":"Twaróg półtłusty na słodko z miodem i bułką + łyżka nasion chia","x-breakfast-43":"Twaróg półtłusty na słodko z miodem i bułką + kakao naturalne","x-breakfast-44":"Twaróg półtłusty na słodko z miodem i bułką + cynamon i jabłko","x-breakfast-45":"Twaróg półtłusty na słodko z miodem i bułką + 15g migdałów","x-breakfast-46":"Twaróg półtłusty na słodko z miodem i bułką + 20g rodzynek","x-breakfast-47":"Twaróg półtłusty na słodko z miodem i bułką + łyżeczka siemienia lnianego","x-breakfast-48":"Twaróg półtłusty na słodko z miodem i bułką + kiwi i mięta","x-breakfast-49":"Twaróg półtłusty na słodko z miodem i bułką + kawa z mlekiem 2%","x-breakfast-50":"Twaróg półtłusty na słodko z miodem i bułką + 2 kostki gorzkiej czekolady","x-breakfast-51":"Omlet z 4 jaj i płatków owsianych + garść malin","x-breakfast-52":"Omlet z 4 jaj i płatków owsianych + łyżka nasion chia","x-breakfast-53":"Omlet z 4 jaj i płatków owsianych + kakao naturalne","x-breakfast-54":"Omlet z 4 jaj i płatków owsianych + cynamon i jabłko","x-breakfast-55":"Omlet z 4 jaj i płatków owsianych + 15g migdałów","x-breakfast-56":"Omlet z 4 jaj i płatków owsianych + 20g rodzynek","x-breakfast-57":"Omlet z 4 jaj i płatków owsianych + łyżeczka siemienia lnianego","x-breakfast-58":"Omlet z 4 jaj i płatków owsianych + kiwi i mięta","x-breakfast-59":"Omlet z 4 jaj i płatków owsianych + kawa z mlekiem 2%","x-breakfast-60":"Omlet z 4 jaj i płatków owsianych + 2 kostki gorzkiej czekolady","x-breakfast-61":"Tosty z opiekacza z szynką i mozzarellą + garść malin","x-breakfast-62":"Tosty z opiekacza z szynką i mozzarellą + łyżka nasion chia","x-breakfast-63":"Tosty z opiekacza z szynką i mozzarellą + kakao naturalne","x-breakfast-64":"Tosty z opiekacza z szynką i mozzarellą + cynamon i jabłko","x-breakfast-65":"Tosty z opiekacza z szynką i mozzarellą + 15g migdałów","x-breakfast-66":"Tosty z opiekacza z szynką i mozzarellą + 20g rodzynek","x-breakfast-67":"Tosty z opiekacza z szynką i mozzarellą + łyżeczka siemienia lnianego","x-breakfast-68":"Tosty z opiekacza z szynką i mozzarellą + kiwi i mięta","x-breakfast-69":"Tosty z opiekacza z szynką i mozzarellą + kawa z mlekiem 2%","x-breakfast-70":"Tosty z opiekacza z szynką i mozzarellą + 2 kostki gorzkiej czekolady","x-breakfast-71":"Kasza manna błyskawiczna z WPC i masłem orzechowym + garść malin","x-breakfast-72":"Kasza manna błyskawiczna z WPC i masłem orzechowym + łyżka nasion chia","x-breakfast-73":"Kasza manna błyskawiczna z WPC i masłem orzechowym + kakao naturalne","x-breakfast-74":"Kasza manna błyskawiczna z WPC i masłem orzechowym + cynamon i jabłko","x-breakfast-75":"Kasza manna błyskawiczna z WPC i masłem orzechowym + 15g migdałów","x-breakfast-76":"Kasza manna błyskawiczna z WPC i masłem orzechowym + 20g rodzynek","x-breakfast-77":"Kasza manna błyskawiczna z WPC i masłem orzechowym + łyżeczka siemienia lnianego","x-breakfast-78":"Kasza manna błyskawiczna z WPC i masłem orzechowym + kiwi i mięta","x-breakfast-79":"Kasza manna błyskawiczna z WPC i masłem orzechowym + kawa z mlekiem 2%","x-breakfast-80":"Kasza manna błyskawiczna z WPC i masłem orzechowym + 2 kostki gorzkiej czekolady","x-breakfast-81":"Serek wiejski High Protein z kajzerkami i łososiem + garść malin","x-breakfast-82":"Serek wiejski High Protein z kajzerkami i łososiem + łyżka nasion chia","x-breakfast-83":"Serek wiejski High Protein z kajzerkami i łososiem + kakao naturalne","x-breakfast-84":"Serek wiejski High Protein z kajzerkami i łososiem + cynamon i jabłko","x-breakfast-85":"Serek wiejski High Protein z kajzerkami i łososiem + 15g migdałów","x-breakfast-86":"Serek wiejski High Protein z kajzerkami i łososiem + 20g rodzynek","x-breakfast-87":"Serek wiejski High Protein z kajzerkami i łososiem + łyżeczka siemienia lnianego","x-breakfast-88":"Serek wiejski High Protein z kajzerkami i łososiem + kiwi i mięta","x-breakfast-89":"Serek wiejski High Protein z kajzerkami i łososiem + kawa z mlekiem 2%","x-breakfast-90":"Serek wiejski High Protein z kajzerkami i łososiem + 2 kostki gorzkiej czekolady","x-breakfast-91":"Tortilla śniadaniowa z jajkiem i serem + garść malin","x-breakfast-92":"Tortilla śniadaniowa z jajkiem i serem + łyżka nasion chia","x-breakfast-93":"Tortilla śniadaniowa z jajkiem i serem + kakao naturalne","x-breakfast-94":"Tortilla śniadaniowa z jajkiem i serem + cynamon i jabłko","x-breakfast-95":"Tortilla śniadaniowa z jajkiem i serem + 15g migdałów","x-breakfast-96":"Tortilla śniadaniowa z jajkiem i serem + 20g rodzynek","x-breakfast-97":"Tortilla śniadaniowa z jajkiem i serem + łyżeczka siemienia lnianego","x-breakfast-98":"Tortilla śniadaniowa z jajkiem i serem + kiwi i mięta","x-breakfast-99":"Tortilla śniadaniowa z jajkiem i serem + kawa z mlekiem 2%","x-breakfast-100":"Tortilla śniadaniowa z jajkiem i serem + 2 kostki gorzkiej czekolady","x-breakfast-101":"Jaglanka błyskawiczna z Skyrem i borówkami + garść malin","x-breakfast-102":"Jaglanka błyskawiczna z Skyrem i borówkami + łyżka nasion chia","x-breakfast-103":"Jaglanka błyskawiczna z Skyrem i borówkami + kakao naturalne","x-breakfast-104":"Jaglanka błyskawiczna z Skyrem i borówkami + cynamon i jabłko","x-breakfast-105":"Jaglanka błyskawiczna z Skyrem i borówkami + 15g migdałów","x-breakfast-106":"Jaglanka błyskawiczna z Skyrem i borówkami + 20g rodzynek","x-breakfast-107":"Jaglanka błyskawiczna z Skyrem i borówkami + łyżeczka siemienia lnianego","x-breakfast-108":"Jaglanka błyskawiczna z Skyrem i borówkami + kiwi i mięta","x-breakfast-109":"Jaglanka błyskawiczna z Skyrem i borówkami + kawa z mlekiem 2%","x-breakfast-110":"Jaglanka błyskawiczna z Skyrem i borówkami + 2 kostki gorzkiej czekolady","x-lunch-1":"Kurczak z patelni z ryżem z woreczka i brokułem + surówka z marchewki","x-lunch-2":"Kurczak z patelni z ryżem z woreczka i brokułem + łyżka pestek dyni","x-lunch-3":"Kurczak z patelni z ryżem z woreczka i brokułem + ogórki kiszone","x-lunch-4":"Kurczak z patelni z ryżem z woreczka i brokułem + pół awokado","x-lunch-5":"Kurczak z patelni z ryżem z woreczka i brokułem + garść rukoli i pomidorki","x-lunch-6":"Kurczak z patelni z ryżem z woreczka i brokułem + 20g startego parmezanu","x-lunch-7":"Kurczak z patelni z ryżem z woreczka i brokułem + szklanka soku pomarańczowego","x-lunch-8":"Kurczak z patelni z ryżem z woreczka i brokułem + łyżeczka oliwy z oliwek","x-lunch-9":"Kurczak z patelni z ryżem z woreczka i brokułem + mix sałat z sosem winegret","x-lunch-10":"Kurczak z patelni z ryżem z woreczka i brokułem + 100g buraczków tartych","x-lunch-11":"Makaron pełnoziarnisty z mięsem mielonym z indyka + surówka z marchewki","x-lunch-12":"Makaron pełnoziarnisty z mięsem mielonym z indyka + łyżka pestek dyni","x-lunch-13":"Makaron pełnoziarnisty z mięsem mielonym z indyka + ogórki kiszone","x-lunch-14":"Makaron pełnoziarnisty z mięsem mielonym z indyka + pół awokado","x-lunch-15":"Makaron pełnoziarnisty z mięsem mielonym z indyka + garść rukoli i pomidorki","x-lunch-16":"Makaron pełnoziarnisty z mięsem mielonym z indyka + 20g startego parmezanu","x-lunch-17":"Makaron pełnoziarnisty z mięsem mielonym z indyka + szklanka soku pomarańczowego","x-lunch-18":"Makaron pełnoziarnisty z mięsem mielonym z indyka + łyżeczka oliwy z oliwek","x-lunch-19":"Makaron pełnoziarnisty z mięsem mielonym z indyka + mix sałat z sosem winegret","x-lunch-20":"Makaron pełnoziarnisty z mięsem mielonym z indyka + 100g buraczków tartych","x-lunch-21":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + surówka z marchewki","x-lunch-22":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + łyżka pestek dyni","x-lunch-23":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + ogórki kiszone","x-lunch-24":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + pół awokado","x-lunch-25":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + garść rukoli i pomidorki","x-lunch-26":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + 20g startego parmezanu","x-lunch-27":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + szklanka soku pomarańczowego","x-lunch-28":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + łyżeczka oliwy z oliwek","x-lunch-29":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + mix sałat z sosem winegret","x-lunch-30":"Kuskus z tuńczykiem w sosie własnym i kukurydzą + 100g buraczków tartych","x-lunch-31":"Pierogi z mięsem z Biedronki ze Skyrem + surówka z marchewki","x-lunch-32":"Pierogi z mięsem z Biedronki ze Skyrem + łyżka pestek dyni","x-lunch-33":"Pierogi z mięsem z Biedronki ze Skyrem + ogórki kiszone","x-lunch-34":"Pierogi z mięsem z Biedronki ze Skyrem + pół awokado","x-lunch-35":"Pierogi z mięsem z Biedronki ze Skyrem + garść rukoli i pomidorki","x-lunch-36":"Pierogi z mięsem z Biedronki ze Skyrem + 20g startego parmezanu","x-lunch-37":"Pierogi z mięsem z Biedronki ze Skyrem + szklanka soku pomarańczowego","x-lunch-38":"Pierogi z mięsem z Biedronki ze Skyrem + łyżeczka oliwy z oliwek","x-lunch-39":"Pierogi z mięsem z Biedronki ze Skyrem + mix sałat z sosem winegret","x-lunch-40":"Pierogi z mięsem z Biedronki ze Skyrem + 100g buraczków tartych","x-lunch-41":"Tortilla z kurczakiem, fasolą czerwoną i serem + surówka z marchewki","x-lunch-42":"Tortilla z kurczakiem, fasolą czerwoną i serem + łyżka pestek dyni","x-lunch-43":"Tortilla z kurczakiem, fasolą czerwoną i serem + ogórki kiszone","x-lunch-44":"Tortilla z kurczakiem, fasolą czerwoną i serem + pół awokado","x-lunch-45":"Tortilla z kurczakiem, fasolą czerwoną i serem + garść rukoli i pomidorki","x-lunch-46":"Tortilla z kurczakiem, fasolą czerwoną i serem + 20g startego parmezanu","x-lunch-47":"Tortilla z kurczakiem, fasolą czerwoną i serem + szklanka soku pomarańczowego","x-lunch-48":"Tortilla z kurczakiem, fasolą czerwoną i serem + łyżeczka oliwy z oliwek","x-lunch-49":"Tortilla z kurczakiem, fasolą czerwoną i serem + mix sałat z sosem winegret","x-lunch-50":"Tortilla z kurczakiem, fasolą czerwoną i serem + 100g buraczków tartych","x-lunch-51":"Kasza gryczana z jajkami sadzonymi i kefirem + surówka z marchewki","x-lunch-52":"Kasza gryczana z jajkami sadzonymi i kefirem + łyżka pestek dyni","x-lunch-53":"Kasza gryczana z jajkami sadzonymi i kefirem + ogórki kiszone","x-lunch-54":"Kasza gryczana z jajkami sadzonymi i kefirem + pół awokado","x-lunch-55":"Kasza gryczana z jajkami sadzonymi i kefirem + garść rukoli i pomidorki","x-lunch-56":"Kasza gryczana z jajkami sadzonymi i kefirem + 20g startego parmezanu","x-lunch-57":"Kasza gryczana z jajkami sadzonymi i kefirem + szklanka soku pomarańczowego","x-lunch-58":"Kasza gryczana z jajkami sadzonymi i kefirem + łyżeczka oliwy z oliwek","x-lunch-59":"Kasza gryczana z jajkami sadzonymi i kefirem + mix sałat z sosem winegret","x-lunch-60":"Kasza gryczana z jajkami sadzonymi i kefirem + 100g buraczków tartych","x-lunch-61":"Łosoś z patelni z kuskusem i szpinakiem + surówka z marchewki","x-lunch-62":"Łosoś z patelni z kuskusem i szpinakiem + łyżka pestek dyni","x-lunch-63":"Łosoś z patelni z kuskusem i szpinakiem + ogórki kiszone","x-lunch-64":"Łosoś z patelni z kuskusem i szpinakiem + pół awokado","x-lunch-65":"Łosoś z patelni z kuskusem i szpinakiem + garść rukoli i pomidorki","x-lunch-66":"Łosoś z patelni z kuskusem i szpinakiem + 20g startego parmezanu","x-lunch-67":"Łosoś z patelni z kuskusem i szpinakiem + szklanka soku pomarańczowego","x-lunch-68":"Łosoś z patelni z kuskusem i szpinakiem + łyżeczka oliwy z oliwek","x-lunch-69":"Łosoś z patelni z kuskusem i szpinakiem + mix sałat z sosem winegret","x-lunch-70":"Łosoś z patelni z kuskusem i szpinakiem + 100g buraczków tartych","x-lunch-71":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + surówka z marchewki","x-lunch-72":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + łyżka pestek dyni","x-lunch-73":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + ogórki kiszone","x-lunch-74":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + pół awokado","x-lunch-75":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + garść rukoli i pomidorki","x-lunch-76":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + 20g startego parmezanu","x-lunch-77":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + szklanka soku pomarańczowego","x-lunch-78":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + łyżeczka oliwy z oliwek","x-lunch-79":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + mix sałat z sosem winegret","x-lunch-80":"Ryż z woreczka z piersią z indyka i sosem słodko-kwaśnym + 100g buraczków tartych","x-lunch-81":"Makaron z sosem pesto, kurczakiem i mozzarellą + surówka z marchewki","x-lunch-82":"Makaron z sosem pesto, kurczakiem i mozzarellą + łyżka pestek dyni","x-lunch-83":"Makaron z sosem pesto, kurczakiem i mozzarellą + ogórki kiszone","x-lunch-84":"Makaron z sosem pesto, kurczakiem i mozzarellą + pół awokado","x-lunch-85":"Makaron z sosem pesto, kurczakiem i mozzarellą + garść rukoli i pomidorki","x-lunch-86":"Makaron z sosem pesto, kurczakiem i mozzarellą + 20g startego parmezanu","x-lunch-87":"Makaron z sosem pesto, kurczakiem i mozzarellą + szklanka soku pomarańczowego","x-lunch-88":"Makaron z sosem pesto, kurczakiem i mozzarellą + łyżeczka oliwy z oliwek","x-lunch-89":"Makaron z sosem pesto, kurczakiem i mozzarellą + mix sałat z sosem winegret","x-lunch-90":"Makaron z sosem pesto, kurczakiem i mozzarellą + 100g buraczków tartych","x-lunch-91":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + surówka z marchewki","x-lunch-92":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + łyżka pestek dyni","x-lunch-93":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + ogórki kiszone","x-lunch-94":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + pół awokado","x-lunch-95":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + garść rukoli i pomidorki","x-lunch-96":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + 20g startego parmezanu","x-lunch-97":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + szklanka soku pomarańczowego","x-lunch-98":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + łyżeczka oliwy z oliwek","x-lunch-99":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + mix sałat z sosem winegret","x-lunch-100":"Gulasz z ciecierzycy i kurczaka z bułką grahamką + 100g buraczków tartych","x-lunch-101":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + surówka z marchewki","x-lunch-102":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + łyżka pestek dyni","x-lunch-103":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + ogórki kiszone","x-lunch-104":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + pół awokado","x-lunch-105":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + garść rukoli i pomidorki","x-lunch-106":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + 20g startego parmezanu","x-lunch-107":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + szklanka soku pomarańczowego","x-lunch-108":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + łyżeczka oliwy z oliwek","x-lunch-109":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + mix sałat z sosem winegret","x-lunch-110":"Kopytka gotowe z patelni z twarogiem i boczkiem/szynką + 100g buraczków tartych","x-dinner-1":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + szklanka kefiru","x-dinner-2":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + garść orzechów włoskich","x-dinner-3":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + papryka i ogórek","x-dinner-4":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + 1 banan na deser","x-dinner-5":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + Skyr pitny (mały)","x-dinner-6":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + łyżka pestek słonecznika","x-dinner-7":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + pomidor malinowy z oliwą","x-dinner-8":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + 2 wafle ryżowe z miodem","x-dinner-9":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + maślanka naturalna","x-dinner-10":"Kanapki na ciepło z tuńczykiem i serem (Tuńczyk Melt) + garść winogron","x-dinner-11":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + szklanka kefiru","x-dinner-12":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + garść orzechów włoskich","x-dinner-13":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + papryka i ogórek","x-dinner-14":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + 1 banan na deser","x-dinner-15":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + Skyr pitny (mały)","x-dinner-16":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + łyżka pestek słonecznika","x-dinner-17":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + pomidor malinowy z oliwą","x-dinner-18":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + 2 wafle ryżowe z miodem","x-dinner-19":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + maślanka naturalna","x-dinner-20":"Sałatka z wędzonym kurczakiem, kaszą bulgur i fetą + garść winogron","x-dinner-21":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + szklanka kefiru","x-dinner-22":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + garść orzechów włoskich","x-dinner-23":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + papryka i ogórek","x-dinner-24":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + 1 banan na deser","x-dinner-25":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + Skyr pitny (mały)","x-dinner-26":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + łyżka pestek słonecznika","x-dinner-27":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + pomidor malinowy z oliwą","x-dinner-28":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + 2 wafle ryżowe z miodem","x-dinner-29":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + maślanka naturalna","x-dinner-30":"Twaróg z rzodkiewką, szczypiorkiem i chlebem razowym + garść winogron","x-dinner-31":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + szklanka kefiru","x-dinner-32":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + garść orzechów włoskich","x-dinner-33":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + papryka i ogórek","x-dinner-34":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + 1 banan na deser","x-dinner-35":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + Skyr pitny (mały)","x-dinner-36":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + łyżka pestek słonecznika","x-dinner-37":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + pomidor malinowy z oliwą","x-dinner-38":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + 2 wafle ryżowe z miodem","x-dinner-39":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + maślanka naturalna","x-dinner-40":"Szakszuka z 4 jaj w passacie pomidorowej z bagietką + garść winogron","x-dinner-41":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + szklanka kefiru","x-dinner-42":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + garść orzechów włoskich","x-dinner-43":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + papryka i ogórek","x-dinner-44":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + 1 banan na deser","x-dinner-45":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + Skyr pitny (mały)","x-dinner-46":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + łyżka pestek słonecznika","x-dinner-47":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + pomidor malinowy z oliwą","x-dinner-48":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + 2 wafle ryżowe z miodem","x-dinner-49":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + maślanka naturalna","x-dinner-50":"Wrap z łososiem wędzonym, serkiem śmietankowym i jajkiem + garść winogron","x-dinner-51":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + szklanka kefiru","x-dinner-52":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + garść orzechów włoskich","x-dinner-53":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + papryka i ogórek","x-dinner-54":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + 1 banan na deser","x-dinner-55":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + Skyr pitny (mały)","x-dinner-56":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + łyżka pestek słonecznika","x-dinner-57":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + pomidor malinowy z oliwą","x-dinner-58":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + 2 wafle ryżowe z miodem","x-dinner-59":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + maślanka naturalna","x-dinner-60":"Naleśniki gotowe z Biedronki z twarogiem waniliowym + garść winogron","x-dinner-61":"Serek wiejski na słono z kabanosami drobiowymi i bułką + szklanka kefiru","x-dinner-62":"Serek wiejski na słono z kabanosami drobiowymi i bułką + garść orzechów włoskich","x-dinner-63":"Serek wiejski na słono z kabanosami drobiowymi i bułką + papryka i ogórek","x-dinner-64":"Serek wiejski na słono z kabanosami drobiowymi i bułką + 1 banan na deser","x-dinner-65":"Serek wiejski na słono z kabanosami drobiowymi i bułką + Skyr pitny (mały)","x-dinner-66":"Serek wiejski na słono z kabanosami drobiowymi i bułką + łyżka pestek słonecznika","x-dinner-67":"Serek wiejski na słono z kabanosami drobiowymi i bułką + pomidor malinowy z oliwą","x-dinner-68":"Serek wiejski na słono z kabanosami drobiowymi i bułką + 2 wafle ryżowe z miodem","x-dinner-69":"Serek wiejski na słono z kabanosami drobiowymi i bułką + maślanka naturalna","x-dinner-70":"Serek wiejski na słono z kabanosami drobiowymi i bułką + garść winogron","x-dinner-71":"Hummus z ciecierzycy, jajka na twardo i pita + szklanka kefiru","x-dinner-72":"Hummus z ciecierzycy, jajka na twardo i pita + garść orzechów włoskich","x-dinner-73":"Hummus z ciecierzycy, jajka na twardo i pita + papryka i ogórek","x-dinner-74":"Hummus z ciecierzycy, jajka na twardo i pita + 1 banan na deser","x-dinner-75":"Hummus z ciecierzycy, jajka na twardo i pita + Skyr pitny (mały)","x-dinner-76":"Hummus z ciecierzycy, jajka na twardo i pita + łyżka pestek słonecznika","x-dinner-77":"Hummus z ciecierzycy, jajka na twardo i pita + pomidor malinowy z oliwą","x-dinner-78":"Hummus z ciecierzycy, jajka na twardo i pita + 2 wafle ryżowe z miodem","x-dinner-79":"Hummus z ciecierzycy, jajka na twardo i pita + maślanka naturalna","x-dinner-80":"Hummus z ciecierzycy, jajka na twardo i pita + garść winogron","x-dinner-81":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + szklanka kefiru","x-dinner-82":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + garść orzechów włoskich","x-dinner-83":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + papryka i ogórek","x-dinner-84":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + 1 banan na deser","x-dinner-85":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + Skyr pitny (mały)","x-dinner-86":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + łyżka pestek słonecznika","x-dinner-87":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + pomidor malinowy z oliwą","x-dinner-88":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + 2 wafle ryżowe z miodem","x-dinner-89":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + maślanka naturalna","x-dinner-90":"Zupa krem z pomidorów (kartonik) z mozzarellą i grzankami + garść winogron","x-dinner-91":"Tatar wołowy gotowy z żółtkiem i pieczywem + szklanka kefiru","x-dinner-92":"Tatar wołowy gotowy z żółtkiem i pieczywem + garść orzechów włoskich","x-dinner-93":"Tatar wołowy gotowy z żółtkiem i pieczywem + papryka i ogórek","x-dinner-94":"Tatar wołowy gotowy z żółtkiem i pieczywem + 1 banan na deser","x-dinner-95":"Tatar wołowy gotowy z żółtkiem i pieczywem + Skyr pitny (mały)","x-dinner-96":"Tatar wołowy gotowy z żółtkiem i pieczywem + łyżka pestek słonecznika","x-dinner-97":"Tatar wołowy gotowy z żółtkiem i pieczywem + pomidor malinowy z oliwą","x-dinner-98":"Tatar wołowy gotowy z żółtkiem i pieczywem + 2 wafle ryżowe z miodem","x-dinner-99":"Tatar wołowy gotowy z żółtkiem i pieczywem + maślanka naturalna","x-dinner-100":"Tatar wołowy gotowy z żółtkiem i pieczywem + garść winogron","x-dinner-101":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + szklanka kefiru","x-dinner-102":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + garść orzechów włoskich","x-dinner-103":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + papryka i ogórek","x-dinner-104":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + 1 banan na deser","x-dinner-105":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + Skyr pitny (mały)","x-dinner-106":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + łyżka pestek słonecznika","x-dinner-107":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + pomidor malinowy z oliwą","x-dinner-108":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + 2 wafle ryżowe z miodem","x-dinner-109":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + maślanka naturalna","x-dinner-110":"Sałatka makaronowa z szynką konserwową, groszkiem i serem + garść winogron","x-snack-1":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) (wersja klasyczna)","x-snack-2":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 15g wiórków kokosowych","x-snack-3":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 1 kiwi","x-snack-4":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + łyżka miodu","x-snack-5":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 20g gorzkiej czekolady","x-snack-6":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + garść truskawek","x-snack-7":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 10g siemienia lnianego","x-snack-8":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 1 jabłko","x-snack-9":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 15g pestek dyni","x-snack-10":"Szejk \u0027Mass Builder\u0027 (Banan + Masło orzechowe + WPC) + 150ml mleka 2%","x-snack-11":"Szejk owsiano-czekoladowy na szybko (wersja klasyczna)","x-snack-12":"Szejk owsiano-czekoladowy na szybko + 15g wiórków kokosowych","x-snack-13":"Szejk owsiano-czekoladowy na szybko + 1 kiwi","x-snack-14":"Szejk owsiano-czekoladowy na szybko + łyżka miodu","x-snack-15":"Szejk owsiano-czekoladowy na szybko + 20g gorzkiej czekolady","x-snack-16":"Szejk owsiano-czekoladowy na szybko + garść truskawek","x-snack-17":"Szejk owsiano-czekoladowy na szybko + 10g siemienia lnianego","x-snack-18":"Szejk owsiano-czekoladowy na szybko + 1 jabłko","x-snack-19":"Szejk owsiano-czekoladowy na szybko + 15g pestek dyni","x-snack-20":"Szejk owsiano-czekoladowy na szybko + 150ml mleka 2%","x-snack-21":"Skyr pitny duży + Chałka z masłem orzechowym (wersja klasyczna)","x-snack-22":"Skyr pitny duży + Chałka z masłem orzechowym + 15g wiórków kokosowych","x-snack-23":"Skyr pitny duży + Chałka z masłem orzechowym + 1 kiwi","x-snack-24":"Skyr pitny duży + Chałka z masłem orzechowym + łyżka miodu","x-snack-25":"Skyr pitny duży + Chałka z masłem orzechowym + 20g gorzkiej czekolady","x-snack-26":"Skyr pitny duży + Chałka z masłem orzechowym + garść truskawek","x-snack-27":"Skyr pitny duży + Chałka z masłem orzechowym + 10g siemienia lnianego","x-snack-28":"Skyr pitny duży + Chałka z masłem orzechowym + 1 jabłko","x-snack-29":"Skyr pitny duży + Chałka z masłem orzechowym + 15g pestek dyni","x-snack-30":"Skyr pitny duży + Chałka z masłem orzechowym + 150ml mleka 2%","x-snack-31":"Kefir + Bułka drożdżowa z serem + Banan (wersja klasyczna)","x-snack-32":"Kefir + Bułka drożdżowa z serem + Banan + 15g wiórków kokosowych","x-snack-33":"Kefir + Bułka drożdżowa z serem + Banan + 1 kiwi","x-snack-34":"Kefir + Bułka drożdżowa z serem + Banan + łyżka miodu","x-snack-35":"Kefir + Bułka drożdżowa z serem + Banan + 20g gorzkiej czekolady","x-snack-36":"Kefir + Bułka drożdżowa z serem + Banan + garść truskawek","x-snack-37":"Kefir + Bułka drożdżowa z serem + Banan + 10g siemienia lnianego","x-snack-38":"Kefir + Bułka drożdżowa z serem + Banan + 1 jabłko","x-snack-39":"Kefir + Bułka drożdżowa z serem + Banan + 15g pestek dyni","x-snack-40":"Kefir + Bułka drożdżowa z serem + Banan + 150ml mleka 2%","x-snack-41":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy (wersja klasyczna)","x-snack-42":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 15g wiórków kokosowych","x-snack-43":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 1 kiwi","x-snack-44":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + łyżka miodu","x-snack-45":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 20g gorzkiej czekolady","x-snack-46":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + garść truskawek","x-snack-47":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 10g siemienia lnianego","x-snack-48":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 1 jabłko","x-snack-49":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 15g pestek dyni","x-snack-50":"Serek wiejski High Protein + Wafle ryżowe z dżemem + Orzechy + 150ml mleka 2%","x-snack-51":"Jogurt proteinowy Go Active + Mieszanka studencka (wersja klasyczna)","x-snack-52":"Jogurt proteinowy Go Active + Mieszanka studencka + 15g wiórków kokosowych","x-snack-53":"Jogurt proteinowy Go Active + Mieszanka studencka + 1 kiwi","x-snack-54":"Jogurt proteinowy Go Active + Mieszanka studencka + łyżka miodu","x-snack-55":"Jogurt proteinowy Go Active + Mieszanka studencka + 20g gorzkiej czekolady","x-snack-56":"Jogurt proteinowy Go Active + Mieszanka studencka + garść truskawek","x-snack-57":"Jogurt proteinowy Go Active + Mieszanka studencka + 10g siemienia lnianego","x-snack-58":"Jogurt proteinowy Go Active + Mieszanka studencka + 1 jabłko","x-snack-59":"Jogurt proteinowy Go Active + Mieszanka studencka + 15g pestek dyni","x-snack-60":"Jogurt proteinowy Go Active + Mieszanka studencka + 150ml mleka 2%","x-snack-61":"Szejk jagodowy na maślance z WPC (wersja klasyczna)","x-snack-62":"Szejk jagodowy na maślance z WPC + 15g wiórków kokosowych","x-snack-63":"Szejk jagodowy na maślance z WPC + 1 kiwi","x-snack-64":"Szejk jagodowy na maślance z WPC + łyżka miodu","x-snack-65":"Szejk jagodowy na maślance z WPC + 20g gorzkiej czekolady","x-snack-66":"Szejk jagodowy na maślance z WPC + garść truskawek","x-snack-67":"Szejk jagodowy na maślance z WPC + 10g siemienia lnianego","x-snack-68":"Szejk jagodowy na maślance z WPC + 1 jabłko","x-snack-69":"Szejk jagodowy na maślance z WPC + 15g pestek dyni","x-snack-70":"Szejk jagodowy na maślance z WPC + 150ml mleka 2%","x-snack-71":"Tosty francuskie na słodko z Skyrem (wersja klasyczna)","x-snack-72":"Tosty francuskie na słodko z Skyrem + 15g wiórków kokosowych","x-snack-73":"Tosty francuskie na słodko z Skyrem + 1 kiwi","x-snack-74":"Tosty francuskie na słodko z Skyrem + łyżka miodu","x-snack-75":"Tosty francuskie na słodko z Skyrem + 20g gorzkiej czekolady","x-snack-76":"Tosty francuskie na słodko z Skyrem + garść truskawek","x-snack-77":"Tosty francuskie na słodko z Skyrem + 10g siemienia lnianego","x-snack-78":"Tosty francuskie na słodko z Skyrem + 1 jabłko","x-snack-79":"Tosty francuskie na słodko z Skyrem + 15g pestek dyni","x-snack-80":"Tosty francuskie na słodko z Skyrem + 150ml mleka 2%","x-snack-81":"Baton proteinowy + Skyr pitny + Banan (wersja klasyczna)","x-snack-82":"Baton proteinowy + Skyr pitny + Banan + 15g wiórków kokosowych","x-snack-83":"Baton proteinowy + Skyr pitny + Banan + 1 kiwi","x-snack-84":"Baton proteinowy + Skyr pitny + Banan + łyżka miodu","x-snack-85":"Baton proteinowy + Skyr pitny + Banan + 20g gorzkiej czekolady","x-snack-86":"Baton proteinowy + Skyr pitny + Banan + garść truskawek","x-snack-87":"Baton proteinowy + Skyr pitny + Banan + 10g siemienia lnianego","x-snack-88":"Baton proteinowy + Skyr pitny + Banan + 1 jabłko","x-snack-89":"Baton proteinowy + Skyr pitny + Banan + 15g pestek dyni","x-snack-90":"Baton proteinowy + Skyr pitny + Banan + 150ml mleka 2%","x-snack-91":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC (wersja klasyczna)","x-snack-92":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 15g wiórków kokosowych","x-snack-93":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 1 kiwi","x-snack-94":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + łyżka miodu","x-snack-95":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 20g gorzkiej czekolady","x-snack-96":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + garść truskawek","x-snack-97":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 10g siemienia lnianego","x-snack-98":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 1 jabłko","x-snack-99":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 15g pestek dyni","x-snack-100":"Wafle kukurydziane z masłem orzechowym i szejkiem WPC + 150ml mleka 2%","x-snack-101":"Kasza manna z kubka + Twaróg półtłusty + Kakao (wersja klasyczna)","x-snack-102":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 15g wiórków kokosowych","x-snack-103":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 1 kiwi","x-snack-104":"Kasza manna z kubka + Twaróg półtłusty + Kakao + łyżka miodu","x-snack-105":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 20g gorzkiej czekolady","x-snack-106":"Kasza manna z kubka + Twaróg półtłusty + Kakao + garść truskawek","x-snack-107":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 10g siemienia lnianego","x-snack-108":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 1 jabłko","x-snack-109":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 15g pestek dyni","x-snack-110":"Kasza manna z kubka + Twaróg półtłusty + Kakao + 150ml mleka 2%"};
Object.assign(KROKI_PELNE, {
"Placki owsiane z bananem i skyrem": [
  "Banana obierz i połam na kawałki. Do wysokiego pojemnika lub kielicha blendera wsyp 80 g płatków owsianych, dodaj banana, 2 jajka i szczyptę soli.",
  "Zmiksuj wszystko na gładką, dość gęstą masę, 30–40 sekund. Jeśli masa jest bardzo gęsta, dodaj 1–2 łyżki wody. Odstaw na 3 min, żeby płatki napęczniały.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją 1 łyżeczką oleju, rozprowadzając go papierowym ręcznikiem.",
  "Nakładaj łyżką porcje ciasta, formując małe placki o średnicy ok. 8 cm. Smaż po 2 min z każdej strony, aż spód się zrumieni, a brzegi się zetną i na wierzchu pojawią się pierwsze pęcherzyki. Przewracaj szpatułką delikatnie.",
  "Gotowe placki układaj na talerzu. Jeśli masz mało miejsca na patelni, smaż partiami, a gotowe przykryj drugim talerzem, żeby nie wystygły.",
  "Podawaj placki ze 200 g skyru i polej 1 łyżeczką miodu. Jedz od razu, póki są ciepłe.",
  "💡 Ostudzone placki możesz przechowywać w lodówce do 2 dni i odgrzać na suchej patelni lub w tosterze."
],
"Chlebek naan z jajecznicą curry": [
  "Pomidor umyj, usuń szypułkę i pokrój w kostkę ok. 1 cm. Natkę posiekaj drobno. Jajka wbij do miski, dodaj 1 łyżeczkę curry i szczyptę soli i roztrzep widelcem do połączenia.",
  "Naan podgrzej na suchej patelni na średnim ogniu po 1 min z każdej strony, aż będzie ciepły i miękki, albo w tosterze. Przykryj go ściereczką, żeby nie wystygł.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Wrzuć pomidora i smaż 1–2 min, aż puści sok i lekko zmięknie.",
  "Zmniejsz ogień do małego i wlej jajka. Gdy brzegi zaczną się ścinać, mieszaj powoli szpatułką od brzegów do środka przez 2–3 min, aż jajecznica będzie ścięta, ale nadal wilgotna i błyszcząca.",
  "Dopraw szczyptą pieprzu, w razie potrzeby odrobiną soli. Zdejmij z ognia, bo jajecznica dojdzie jeszcze na gorącej patelni.",
  "Wyłóż jajecznicę na ciepły naan i posyp natką. Podawaj od razu."
],
"x-breakfast-6": [
  "Wlej 300 ml mleka 2% do małego garnka i podgrzewaj na średnim ogniu 2–3 min, aż na brzegach pojawią się pęcherzyki, ale mleko jeszcze nie wrze. Możesz też podgrzać je w mikrofalówce w misce, ok. 2 min.",
  "Do głębokiej miski wsyp 80 g płatków owsianych błyskawicznych i 20 g rodzynek sułtańskich.",
  "Zalej płatki gorącym mlekiem, dokładnie wymieszaj i odstaw na 3 min, żeby płatki napęczniały, a rodzynki zmiękły.",
  "Poczekaj, aż owsianka lekko przestygnie i będzie ciepła, ale nie parząca. Dzięki temu odżywka się nie zważy i nie zrobi grudek.",
  "Wsyp 30 g odżywki WPC i wmieszaj energicznie łyżką lub trzepaczką, aż nie będzie grudek. Jeśli owsianka jest zbyt gęsta, dolej 1–2 łyżki mleka lub ciepłej wody. Jedz od razu.",
  "💡 Odżywkę wmieszaj dopiero do przestudzonej owsianki – w zbyt gorącej łatwo się zważy i zrobi się grudkowata."
],
"Kurczak curry z mlekiem kokosowym i ryżem": [
  "Wsyp 80 g ryżu na sitko i przepłucz pod zimną wodą, aż woda będzie prawie przezroczysta. Przełóż do garnka, zalej 160 ml wody, dodaj szczyptę soli i zagotuj.",
  "Zmniejsz ogień na najmniejszy, przykryj i gotuj 12 min. Zdejmij z ognia i nie odkrywając, odstaw na 5 min, aż ryż wchłonie całą wodę.",
  "W tym czasie 200 g piersi z kurczaka osusz i pokrój w kostkę ok. 2 cm. Cebulę obierz i pokrój w drobną kostkę. Paprykę umyj, usuń gniazdo nasienne i pokrój w paski szerokości ok. 1 cm.",
  "Rozgrzej 1 łyżeczkę oleju w szerokiej patelni lub garnku na średnio-dużym ogniu. Wrzuć kurczaka i smaż 4 min, mieszając, aż ze wszystkich stron zbieleje i lekko się zarumieni. Dodaj cebulę i smaż 2 min, aż się zeszkli.",
  "Dodaj paprykę i 1 łyżkę pasty curry. Smaż 1 min, ciągle mieszając, żeby pasta się nie przypaliła i puściła aromat.",
  "Wlej 100 ml mleka kokosowego, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały i duś pod przykryciem 10 min, mieszając od czasu do czasu, aż papryka zmięknie, a sos lekko zgęstnieje. Kurczak ma być w całości biały, a po nakłuciu widelcem wypływa przezroczysty sok.",
  "Spróbuj i dopraw solą. Jeśli sos jest za gęsty, dolej 2–3 łyżki wody. Ryż rozluźnij widelcem, przełóż na talerz i polej curry.",
  "💡 Danie przechowuj w lodówce do 2 dni, ryż osobno od sosu. Odgrzewaj z łyżką wody, aż będzie gorące w środku."
],
"Enchiladas z indykiem zapiekane": [
  "Nagrzej piekarnik do 190°C (góra-dół, środkowa półka). Cebulę obierz i posiekaj w drobną kostkę. 100 g fasoli odsącz z zalewy na sitku i przepłucz pod zimną wodą. 40 g cheddara zetrzyj na tarce o grubych oczkach.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu, dodaj kilka kropel oleju i cebulę. Smaż 3 min, aż się zeszkli.",
  "Dodaj 120 g mięsa mielonego z indyka, zwiększ ogień na średnio-duży i smaż 6–7 min, rozdrabniając drewnianą łyżką, aż mięso będzie całkowicie białe, bez różowych fragmentów. Dopraw ½ łyżeczki kminu rzymskiego lub papryki słodkiej, szczyptą soli i szczyptą pieprzu.",
  "Dodaj fasolę i 3 łyżki sosu pomidorowego z porcji 150 g, wymieszaj i smaż jeszcze 2 min. Zdejmij z ognia.",
  "Na środku każdej z 2 tortilli ułóż połowę farszu w pasku wzdłuż. Zwiń ciasno i ułóż szwem do dołu w naczyniu żaroodpornym tak, żeby ciasno do siebie przylegały.",
  "Polej enchiladas resztą sosu pomidorowego, tak żeby pokrył wierzch i brzegi tortilli, i posyp startym cheddarem.",
  "Zapiekaj 20 min, aż ser się roztopi, zrumieni, a sos będzie bulgotał na brzegach. Wyjmij i odstaw na 5 min, żeby danie się ułożyło.",
  "💡 Resztki przechowuj przykryte w lodówce do 2 dni. Przed zapieczeniem możesz dodać do farszu ostrą papryczkę lub chili w płatkach."
],
"x-lunch-6": [
  "Zagotuj w garnku ok. 1 litra wody ze szczyptą soli. Wrzuć woreczek ryżu basmati (100 g) i gotuj 12 min na średnim ogniu, według opakowania.",
  "W tym czasie 180 g piersi z kurczaka w przyprawie gyros osusz ręcznikiem papierowym i pokrój w kostkę ok. 2 cm. Jeśli kurczak nie jest wcześniej przyprawiony, obtocz go w 1 łyżeczce przyprawy gyros.",
  "Rozgrzej 1 łyżkę oliwy na średnio-dużym ogniu w patelni. Wrzuć kurczaka i smaż 6–7 min, często mieszając, aż się zarumieni, a w środku będzie biały, bez różowych miejsc.",
  "Dorzuć 150 g mrożonego brokuła prosto z mrożonki, podlej 2–3 łyżkami wody i przykryj. Duś na średnim ogniu 4–5 min, aż brokuł zmięknie i będzie gorący.",
  "Wyjmij woreczek z ryżem łyżką cedzakową, odsącz, rozetnij nożyczkami i wyłóż ryż na talerz.",
  "Obok ułóż kurczaka z brokułem. Dopraw szczyptą pieprzu i na koniec posyp 20 g startego parmezanu lub Grana Padano.",
  "💡 Danie możesz przygotować na zapas: w zamkniętym pojemniku wytrzyma do 2 dni w lodówce. Odgrzewaj z łyżką wody."
],
"Sałatka grecka z kurczakiem i pitą": [
  "150 g piersi z kurczaka osusz i oprósz szczyptą soli, szczyptą pieprzu i ½ łyżeczki oregano. Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i dodaj kilka kropel oleju.",
  "Smaż kurczaka 5–6 min z każdej strony, aż się zarumieni, a sok po nakłuciu będzie przezroczysty i w środku nie będzie różowego. Przełóż na deskę i odstaw na 3 min.",
  "W tym czasie pomidor, ogórek i paprykę umyj. Paprykę oczyść z gniazda nasiennego. Wszystkie warzywa pokrój w kostkę ok. 2 cm i przełóż do miski.",
  "50 g fety pokrusz lub pokrój w kostkę. 30 g oliwek odsącz i przekrój na połówki. Dodaj do warzyw.",
  "Kurczaka pokrój w paski lub kostkę i dodaj do miski. Polej 1 łyżką oliwy, oprósz ½ łyżeczki oregano, szczyptą soli i szczyptą pieprzu i delikatnie wymieszaj. Spróbuj i dopraw, pamiętając, że feta i oliwki są słone.",
  "Pitę podgrzej 1 min na suchej patelni lub w tosterze, aż będzie ciepła i miękka. Podawaj do sałatki.",
  "💡 Sałatkę jedz od razu, bo warzywa puszczają sok. Na wynos trzymaj dressing osobno i dodaj tuż przed jedzeniem."
],
"Domowe nuggetsy w płatkach kukurydzianych z batatami": [
  "Nagrzej piekarnik do 210°C (góra-dół) i wyłóż blachę papierem do pieczenia. Bataty (250 g) umyj, obierz i pokrój w słupki grubości ok. 1 cm.",
  "Bataty przełóż do miski, wymieszaj z 1 łyżką oleju, szczyptą soli i szczyptą papryki słodkiej. Rozłóż w jednej warstwie na blasze, tak żeby się nie stykały. Wstaw do piekarnika na 25 min, przewracając w połowie czasu.",
  "W tym czasie 40 g płatków kukurydzianych włóż do woreczka i rozkrusz wałkiem na drobne okruchy, z kawałkami nie większymi niż 5 mm. Wsyp do płaskiego talerza i dopraw szczyptą soli i szczyptą pieprzu.",
  "180 g piersi z kurczaka osusz i pokrój w kawałki wielkości ok. 3 cm. Jajko rozbij do głębokiego talerza i roztrzep widelcem.",
  "Kawałki kurczaka zanurzaj po kolei w jajku, a potem obtaczaj dokładnie w płatkach, lekko dociskając. Układaj na drugiej blasze wyłożonej papierem.",
  "Blachę z nuggetsami włóż do piekarnika, gdy bataty mają jeszcze 15 min do końca. Piecz 15 min, przewracając raz po 8 min, aż panierka będzie złota i chrupiąca, a w środku kurczak całkowicie biały, bez różowych miejsc.",
  "Podawaj nuggetsy z batatami i 1 łyżką ketchupu do maczania.",
  "💡 Nuggetsy możesz zamrozić po upieczeniu i odgrzewać w piekarniku w 180°C przez 10 min, żeby panierka znów była chrupiąca."
],
"x-dinner-6": [
  "Nagrzej piekarnik do 200°C (góra-dół, środkowa półka) i wyłóż blachę papierem do pieczenia. Jeśli wolisz patelnię, nie nagrzewaj piekarnika.",
  "Tuńczyka z 1 puszki dokładnie odsącz z zalewy, wyłóż do miseczki i rozdrobnij widelcem. Dodaj 20 g majonezu lekkiego, szczyptę pieprzu i wymieszaj na jednolitą pastę.",
  "Na 4 kromkach chleba żytniego rozsmaruj pastę równą warstwą, aż do brzegów.",
  "Na każdej kromce ułóż plastry sera żółtego, łącznie 40 g, tak żeby przykrywały całą powierzchnię.",
  "Piekarnik: ułóż kanapki na blasze i zapiekaj 5–6 min, aż ser się roztopi i zacznie lekko rumienić. Patelnia: ułóż kanapki na suchej patelni, przykryj pokrywką i podgrzewaj na małym ogniu 5–6 min, aż ser się roztopi.",
  "Przełóż kanapki na talerz, odstaw na minutę, żeby ser lekko zgęstniał. Obok podaj 15 g łuskanego słonecznika w osobnej miseczce lub posyp nimi kanapki.",
  "💡 Kanapki najlepiej smakują od razu po zapieczeniu. Pastę z tuńczykiem możesz przygotować dzień wcześniej i trzymać w lodówce."
],
"Szejk truskawkowy na skyrze": [
  "Truskawki (150 g) umyj i usuń szypułki. Mogą być też mrożone prosto z mrożonki – wtedy szejk będzie gęstszy i zimniejszy.",
  "Do blendera wlej 200 ml mleka, dodaj 250 g skyru, truskawki, 30 g płatków owsianych i 1 łyżeczkę miodu.",
  "Miksuj 40–60 sekund na wysokich obrotach, aż płatki całkiem się rozdrobnią i szejk będzie gładki, bez grudek.",
  "Spróbuj i w razie potrzeby dodaj trochę miodu lub dolej 2–3 łyżki mleka, jeśli jest zbyt gęsty. Przelej do szklanki i wypij od razu.",
  "💡 Jeśli blender ma słabszy silnik, najpierw zmiksuj płatki z mlekiem, a potem dodaj resztę. Szejk dłużej niż kilka godzin w lodówce zgęstnieje, więc przed piciem go przemieszaj."
],
"Mini caprese z pesto i kromką chleba": [
  "150 g pomidorków koktajlowych umyj, osusz i przekrój każdy na połówki lub na ćwiartki, jeśli są większe. Przełóż do miski.",
  "125 g mozzarelli odsącz z zalewy, osusz ręcznikiem papierowym i porwij dłońmi na kawałki wielkości ok. 2 cm. Dodaj do pomidorków.",
  "Dodaj 10 g pesto, szczyptę pieprzu i delikatnie wymieszaj, żeby pesto obtoczyło składniki, ale ich nie rozgniatało. Spróbuj i w razie potrzeby dodaj szczyptę soli.",
  "Kromkę chleba możesz opiec 1–2 min w tosterze lub na suchej patelni. Podawaj do caprese i wycieraj nim sos z miski.",
  "💡 Caprese jedz od razu lub w ciągu 2 godz., bo pomidory puszczają sok. Na wynos trzymaj pesto osobno."
],
"x-snack-6": [
  "80 g truskawek opłucz pod zimną wodą i odetnij szypułki. Dużego banana obierz i połam na kawałki.",
  "Do blendera wlej 350 ml mleka 2%, a następnie dodaj truskawki, banana, 30 g masła orzechowego i 30 g odżywki WPC. Płyny wlewaj na spód, żeby proszek nie przywarł do dna.",
  "Miksuj 60 sekund na wysokich obrotach, aż szejk będzie gładki, jednolity, bez grudek odżywki i bez kawałków owoców.",
  "Przelej do dużej szklanki i wypij od razu, bo szejk z bananem szybko ciemnieje i gęstnieje.",
  "💡 Jeśli chcesz zimniejszy szejk, użyj schłodzonego mleka lub mrożonych truskawek i banana."
]
});
Object.assign(KROKI_PELNE, {
"Omlet z pieczarkami, serem i pomidorem": [
  "Oczyść 150 g pieczarek suchym papierowym ręcznikiem lub lekko wilgotną ściereczką (nie płucz ich pod wodą, bo chłoną ją jak gąbka) i pokrój w cienkie plasterki grubości ok. 3 mm. Pomidor umyj, wytnij gniazdo nasienne i pokrój w plasterki grubości ok. 5 mm.",
  "W miseczce roztrzep widelcem 4 jajka ze szczyptą soli i szczyptą pieprzu – tylko tyle, żeby żółtka połączyły się z białkami.",
  "Rozgrzej na średnim ogniu dużą patelnię (najlepiej z powłoką nieprzywierającą) i roztop na niej łyżeczkę masła. Wrzuć pieczarki i smaż 4–5 min, często mieszając, aż puszczą wodę, a ta odparuje i pieczarki się zrumienią. Dopraw szczyptą soli.",
  "Zmniejsz ogień do małego i wlej jajka na pieczarki. Smaż 2–3 min bez mieszania, co jakiś czas unosząc brzegi szpatułką, żeby płynne jajko spłynęło pod spód.",
  "Gdy wierzch jest prawie ścięty, ale jeszcze lekko błyszczący, połóż na jednej połowie omletu 2 plastry sera żółtego i plasterki pomidora. Przykryj patelnię na 1 min, żeby ser się roztopił.",
  "Złóż omlet na pół szpatułką i przełóż na talerz. W tym czasie opiecz 2 kromki chleba w tosterze lub na suchej patelni i podaj je obok omletu.",
  "💡 Pomidor dodany dopiero na koniec zachowuje świeżość i nie rozwadnia omletu."
],
"Kanapki z jajkiem, awokado i rzodkiewką": [
  "Włóż 3 jajka do małego garnka i zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od momentu wrzenia gotuj 9 min na średnim ogniu.",
  "Odlej wrzątek i zalej jajka zimną wodą na 3 min – łatwiej się obiorą, a żółtka nie zszarzeją.",
  "W tym czasie przekrój awokado wzdłuż, wyjmij pestkę i wydrąż miąższ łyżką do miseczki. Rozgnieć widelcem ze szczyptą soli, szczyptą pieprzu i kilkoma kroplami soku z cytryny (jeśli masz).",
  "4 rzodkiewki umyj, odetnij końcówki i pokrój w cienkie plasterki. Szczypiorek umyj i posiekaj drobno.",
  "Obierz jajka i pokrój je w plastry grubości ok. 5 mm – najłatwiej nożem zwilżonym wodą.",
  "Posmaruj 3 kromki chleba razowego pastą z awokado, ułóż plastry jajek i rzodkiewki, posyp szczypiorkiem i odrobiną soli. Jedz od razu, bo awokado szybko ciemnieje."
],
"Pudding chia ze skyrem i malinami": [
  "Wieczorem wsyp 40 g nasion chia do szklanego słoika lub miski i zalej 250 ml mleka. Od razu energicznie wymieszaj łyżką, sięgając do dna, żeby nasiona nie zbiły się w grudki.",
  "Odstaw na 5 min, po czym wymieszaj jeszcze raz – dzięki temu nasiona równomiernie napęcznieją w całym płynie.",
  "Przykryj i wstaw do lodówki na całą noc, minimum na 6 godz. Pudding powinien zgęstnieć do konsystencji budyniu.",
  "Rano wymieszaj pudding. Jeśli jest za gęsty, dodaj 2–3 łyżki mleka. 100 g malin delikatnie opłucz i osusz; mrożone rozmroź w misce.",
  "Do szklanki lub miski wyłóż warstwami: połowę puddingu, połowę ze 200 g skyru i połowę malin, potem resztę puddingu i resztę skyru. Na wierzch daj pozostałe maliny, posyp 30 g granoli i polej 1 łyżeczką miodu.",
  "💡 Samo chia z mlekiem zrobisz na 2–3 dni do przodu – trzymaj je w szczelnym słoiku w lodówce. Granolę dodawaj dopiero tuż przed jedzeniem, żeby została chrupiąca."
],
"Jajka po turecku na jogurcie czosnkowym": [
  "Ząbek czosnku obierz i przeciśnij przez praskę. Wymieszaj z 200 g jogurtu greckiego i szczyptą soli, rozłóż jogurt na głębokim talerzu i zostaw w temperaturze pokojowej – nie powinien być lodowaty.",
  "Rozgrzej na średnim ogniu małą patelnię i roztop na niej połowę łyżeczki masła. Wbij ostrożnie 3 jajka i smaż 3 min, aż białko się zetnie, a żółtka pozostaną lekko płynne. Posól szczyptą soli.",
  "Wyjmij jajka szpatułką i ułóż na jogurcie. Na patelni zostaw resztę masła (dodaj drugą połowę łyżeczki) na małym ogniu, wsyp ½ łyżeczki słodkiej papryki i podgrzewaj 20 sekund, mieszając, żeby papryka nie zgorzkniała.",
  "Polej jajka czerwonym masłem z patelni i posyp szczyptą pieprzu.",
  "Podawaj od razu z 3 kromkami chleba, najlepiej lekko opieczonego, do maczania w żółtku i jogurcie."
],
"Owsianka pieczona z jabłkiem i orzechami": [
  "Nagrzej piekarnik do 180°C (góra-dół) i ustaw ruszt na środkowym poziomie. Małe naczynie żaroodporne o pojemności ok. 500 ml wysmaruj odrobiną masła lub oleju.",
  "Jabłko umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm (skórkę możesz zostawić). 20 g orzechów włoskich grubo posiekaj.",
  "W misce wymieszaj 70 g płatków owsianych, 30 g odżywki białkowej i ½ łyżeczki cynamonu. Dodaj 250 ml mleka i 1 jajko i mieszaj widelcem, aż nie będzie grudek odżywki.",
  "Wmieszaj połowę jabłka i przelej masę do naczynia. Na wierzchu rozłóż resztę jabłka i posyp orzechami.",
  "Piecz 25 min, aż owsianka się zetnie, a wierzch lekko się zrumieni. Po lekkim potrząśnięciu naczyniem środek nie powinien się chybotać.",
  "Odstaw na 3–5 min, żeby owsianka się związała, i jedz na ciepło prosto z naczynia.",
  "💡 Wystudzona owsianka wytrzyma 2 dni w lodówce; odgrzewaj ją 1 min w mikrofali z odrobiną mleka."
],
"Kanapki z pastą jajeczną": [
  "Włóż 4 jajka do garnka, zalej zimną wodą i zagotuj. Od momentu wrzenia gotuj 9 min na średnim ogniu, aż będą ugotowane na twardo. Odlej wodę i zalej jajka zimną na 3 min.",
  "W tym czasie umyj i drobno posiekaj szczypiorek. Pomidor umyj i pokrój w plasterki grubości ok. 5 mm.",
  "Obierz jajka i posiekaj je nożem lub rozgnieć widelcem na drobne kawałki.",
  "Przełóż jajka do miseczki, dodaj 1 łyżkę majonezu, 1 łyżkę jogurtu naturalnego i połowę szczypiorku. Wymieszaj, dopraw szczyptą soli i szczyptą pieprzu, spróbuj i w razie potrzeby dopraw jeszcze raz.",
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni (po 1–2 min z każdej strony). Rozsmaruj na nich pastę grubą warstwą, posyp resztą szczypiorku i podawaj z plasterkami pomidora.",
  "💡 Pasta wytrzyma w szczelnym pojemniku w lodówce do 2 dni – dobra na kanapki do pracy."
],
"Owsianka nocna z jogurtem i borówkami": [
  "Do słoika o pojemności ok. 500 ml wsyp 70 g płatków owsianych, 15 g nasion chia i 30 g odżywki białkowej. Wymieszaj łyżką na sucho.",
  "Dodaj 200 g jogurtu greckiego i wlej 150 ml mleka. Mieszaj dokładnie, aż odżywka się rozpuści, a masa będzie jednolita i bez grudek.",
  "Zakręć słoik i wstaw do lodówki na minimum 6 godz., najlepiej na całą noc. Płatki wchłoną płyn i owsianka zgęstnieje.",
  "Rano wymieszaj. Jeśli owsianka jest za gęsta, dolej 2–3 łyżki mleka. 100 g borówek opłucz i osusz; mrożone rozmroź.",
  "Na wierzch wyłóż borówki i polej 1 łyżeczką miodu. Jedz na zimno prosto ze słoika.",
  "💡 Owsianka bez owoców wytrzyma w lodówce 3 dni – owoce i miód dodawaj dopiero przed jedzeniem."
],
"Placuszki twarogowe z jogurtem i truskawkami": [
  "100 g truskawek opłucz, odetnij szypułki i pokrój w ćwiartki lub plasterki. Przełóż do miseczki.",
  "200 g twarogu rozgnieć widelcem w misce na drobne okruchy. Dodaj 2 jajka, 40 g mąki i 1 łyżeczkę miodu. Wymieszaj na jednolite, gęste ciasto – powinno spadać z łyżki powoli.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą i natłuść ją łyżeczką oleju (nadmiar przetrzyj papierowym ręcznikiem).",
  "Nakładaj ciasto łyżką, formując placuszki o średnicy ok. 6 cm. Smaż 2–3 min z każdej strony, aż spód się zarumieni, a brzegi się zetną. Odwracaj delikatnie szeroką szpatułką.",
  "Jeśli placuszki szybko ciemnieją, a w środku są jeszcze płynne, zmniejsz ogień i smaż dłużej. Gotowe odkładaj na talerz.",
  "Podawaj ciepłe ze 150 g jogurtu naturalnego i truskawkami.",
  "💡 Ciasto na placuszki jest delikatne – nie zwiększaj ognia, bo wierzch się przypali, a środek zostanie surowy."
],
"Kanapki z hummusem, jajkiem i papryką": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Od momentu wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną na 3 min.",
  "W tym czasie umyj paprykę, wytnij gniazdo nasienne i pokrój w cienkie paski. Pół ogórka umyj i pokrój w plasterki grubości ok. 3 mm.",
  "Obierz ostudzone jajka i pokrój je w plastry grubości ok. 5 mm.",
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni i posmaruj je grubo 80 g hummusu.",
  "Na hummusie ułóż plastry jajek, paski papryki i plasterki ogórka. Posyp szczyptą soli i pieprzu i podawaj od razu."
],
"Smoothie bowl z owocami leśnymi i granolą": [
  "Banana obierz i pokrój w grube plastry. Jeśli 200 g owoców jest mrożonych, nie rozmrażaj ich – dzięki temu smoothie będzie gęste jak lody.",
  "Do wysokiego pojemnika blendera włóż 200 g skyru, 30 g odżywki białkowej i banana, a na wierzch mrożone owoce.",
  "Miksuj 1–2 min na wysokich obrotach, co jakiś czas zatrzymując blender i zsuwając owoce ze ścianek łyżką. Krem powinien być gęsty, tak żeby łyżka w nim stała. Jeśli blender się zacina, dodaj 1–2 łyżki mleka lub wody.",
  "Przełóż krem do miski i wyrównaj wierzch.",
  "Posyp 50 g granoli i 10 g wiórków kokosowych. Jedz od razu łyżeczką, zanim krem zacznie się rozpuszczać.",
  "💡 Granolę dodawaj tuż przed jedzeniem, bo szybko mięknie."
],
"Omlet na słodko z twarogiem i malinami": [
  "W misce roztrzep 3 jajka z 30 g mąki i 100 ml mleka na gładkie ciasto bez grudek. Dodaj szczyptę soli. Odstaw na 5 min.",
  "W tym czasie w drugiej miseczce rozgnieć widelcem 150 g twarogu z 1 łyżeczką miodu. 100 g malin delikatnie opłucz i osusz; mrożone rozmroź.",
  "Rozgrzej na średnim ogniu dużą patelnię z powłoką nieprzywierającą i roztop na niej łyżeczkę masła. Wlej ciasto i rozprowadź równomiernie.",
  "Zmniejsz ogień do małego, przykryj i smaż 4 min, aż wierzch się zetnie i przestanie być płynny, a spód lekko się zrumieni.",
  "Na jednej połowie omletu rozłóż twaróg z miodem i część malin. Drugą połowę złóż na wierzch szpatułką.",
  "Przełóż na talerz i posyp resztą malin. Podawaj od razu, na ciepło."
],
"Grzanki z jajkiem sadzonym, szpinakiem i fetą": [
  "Rozgrzej suchą patelnię na średnim ogniu i opiekaj 3 kromki chleba po 1–2 min z każdej strony, aż się zarumienią. Przełóż na talerz.",
  "Na tę samą patelnię wlej połowę łyżeczki oliwy. Wrzuć 60 g szpinaku i mieszaj 1–2 min, aż zwiędnie. Dopraw szczyptą soli i pieprzu, odciśnij nadmiar wody i rozłóż na grzankach.",
  "Patelnię przetrzyj papierowym ręcznikiem, dolej resztę oliwy i rozgrzej na średnim ogniu. Wbij 3 jajka i smaż 3 min, aż białko się zetnie, a żółtka pozostaną lekko płynne. Posól szczyptą soli.",
  "Połóż po jajku na każdej grzance ze szpinakiem.",
  "40 g fety pokrusz palcami na wierzch i posyp pieprzem. Podawaj od razu."
],
"Kasza jaglana na mleku z jabłkiem i cynamonem": [
  "Przepłucz 70 g kaszy jaglanej na sitku gorącą wodą (najlepiej wrzątkiem) przez ok. 1 min, żeby pozbyć się goryczki.",
  "Zagotuj w garnku 300 ml mleka na średnim ogniu. Wsyp kaszę i zmniejsz ogień na mały. Gotuj 15 min pod przykryciem, mieszając co kilka minut, aż kasza zmięknie i wchłonie większość mleka.",
  "W tym czasie jabłko umyj i zetrzyj na tarce o grubych oczkach (razem ze skórką, bez gniazda nasiennego). 15 g migdałów grubo posiekaj nożem.",
  "Dodaj starte jabłko i ½ łyżeczki cynamonu do kaszy i gotuj jeszcze 2 min.",
  "Zdejmij garnek z ognia i odczekaj 1 min. Wsyp 30 g odżywki białkowej i szybko mieszaj, aby nie powstały grudki. Jeśli kasza jest za gęsta, dolej łyżkę mleka.",
  "Przełóż do miski i posyp migdałami.",
  "💡 Odżywkę zawsze dodawaj poza ogniem – we wrzątku zwija się w grudki."
],
"Kanapki z pastą z tuńczyka": [
  "Włóż jajko do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "Tuńczyka z puszki dokładnie odsącz, odciskając nadmiar płynu na sitku, i przełóż do miski. Rozdrobnij widelcem.",
  "Jajko posiekaj drobno. Ogórka kiszonego pokrój w kostkę ok. 3 mm i lekko odciśnij z soku. 50 g kukurydzy odsącz na sitku.",
  "Wymieszaj tuńczyka z jajkiem, ogórkiem, kukurydzą, 1 łyżką majonezu i 1 łyżką jogurtu naturalnego. Dopraw szczyptą pieprzu, a sól dodaj dopiero po spróbowaniu – tuńczyk i ogórek są już słone.",
  "Opiecz 4 kromki chleba w tosterze lub na suchej patelni. Rozłóż pastę na dwóch kromkach, przykryj pozostałymi i przekrój kanapki na pół.",
  "💡 Pasta wytrzyma do 2 dni w pojemniku w lodówce; ogórka najlepiej dodać tuż przed jedzeniem, żeby nie puścił soku."
],
"Muffinki jajeczne z warzywami": [
  "Nagrzej piekarnik do 180°C (góra-dół). Foremki na muffiny (ok. 6 sztuk) wysmaruj lekko olejem lub wyłóż papilotkami silikonowymi.",
  "Paprykę umyj, wytnij gniazdo nasienne i pokrój w drobną kostkę ok. 5 mm. 50 g szpinaku opłucz i posiekaj grubo. 40 g sera żółtego zetrzyj na tarce o grubych oczkach.",
  "W dużej misce roztrzep widelcem 5 jajek z ½ łyżeczki soli i szczyptą pieprzu. Dodaj paprykę, szpinak i ¾ sera, wymieszaj.",
  "Rozlej masę do foremek mniej więcej do ¾ wysokości, bo jajka wyrosną. Posyp resztą sera.",
  "Piecz 18–20 min, aż muffinki się zetną i lekko zarumienią, a patyczek wbity w środek wyjdzie suchy.",
  "Odstaw na 5 min, po czym wyjmij z foremek. Podawaj ciepłe z bułką grahamką.",
  "💡 Wystudzone muffinki przechowuj w pojemniku w lodówce do 3 dni; odgrzewaj 30 sekund w mikrofali."
],
"Jaglanka czekoladowa z gruszką": [
  "Przepłucz 70 g kaszy jaglanej na sitku gorącą wodą przez ok. 1 min, żeby pozbyć się goryczki.",
  "W garnku rozmieszaj 10 g kakao w 300 ml mleka, tak żeby kakao się rozpuściło. Zagotuj na średnim ogniu, wsyp kaszę, zmniejsz ogień na mały i gotuj 15 min pod przykryciem, mieszając co kilka minut, aż kasza zmięknie.",
  "W tym czasie gruszkę umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm. 15 g orzechów włoskich grubo posiekaj.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, energicznie mieszając, żeby nie zrobiły się grudki.",
  "Przełóż jaglankę do miski, na wierzch wyłóż gruszkę i posyp orzechami.",
  "💡 Jeśli kasza za bardzo zgęstnieje, dolej łyżkę mleka i krótko podgrzej."
],
"Tosty z awokado i jajkiem w koszulce": [
  "W szerokim garnku zagotuj ok. 1 litra wody z 1 łyżką octu, po czym zmniejsz ogień tak, żeby woda tylko leciutko pyrkała, bez intensywnego bulgotania.",
  "W tym czasie przekrój awokado, wyjmij pestkę i wydrąż miąższ łyżką. Rozgnieć widelcem z 1 łyżeczką soku z cytryny, szczyptą soli i szczyptą pieprzu. 50 g rukoli opłucz i osusz.",
  "Każde jajko wbij osobno do małej miseczki. Wodę zakręć łyżką w wir i wlej delikatnie jedno jajko na środek. Gotuj 3 min, aż białko się zetnie, a żółtko pozostanie płynne. Wyjmij łyżką cedzakową i połóż na ręczniku papierowym. Powtórz z pozostałymi 2 jajkami.",
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni po 1–2 min z każdej strony, na złoty kolor.",
  "Posmaruj chleb pastą z awokado, ułóż rukolę i na wierzchu jajko w koszulce. Posyp solą i pieprzem i podawaj od razu.",
  "💡 Jajka w koszulce najłatwiej wychodzą z najświeższych jaj – w starych białko jest rzadkie i rozpływa się w wodzie."
],
"Naleśniki owsiane z twarogiem i truskawkami": [
  "Do blendera wsyp 60 g płatków owsianych, wbij 2 jajka i wlej 200 ml mleka. Dodaj szczyptę soli. Miksuj 1 min, aż ciasto będzie gładkie. Odstaw na 5 min, żeby płatki napęczniały.",
  "W tym czasie rozgnieć widelcem 200 g twarogu z 1 łyżeczką miodu na gładką masę. 100 g truskawek opłucz, odetnij szypułki i pokrój w plasterki.",
  "Rozgrzej na średnim ogniu patelnię o średnicy ok. 24 cm i natłuść ją łyżeczką oleju, a nadmiar rozetrzyj papierowym ręcznikiem.",
  "Wlej ok. ¼ ciasta, obracając patelnią, żeby rozlało się cienko. Smaż 1–2 min, aż brzegi się zetną i odstaną od patelni, odwróć i smaż jeszcze 1 min. Powtórz, aby uzyskać 3–4 naleśniki.",
  "Na każdym naleśniku rozsmaruj porcję twarogu, zwiń lub złóż w trójkąt.",
  "Podawaj ciepłe, z plasterkami truskawek na wierzchu lub obok.",
  "💡 Jeśli ciasto zgęstnieje po odstaniu, dolej 1–2 łyżki mleka."
],
"Jajecznica z łososiem wędzonym": [
  "Szczypiorek umyj i posiekaj drobno. 70 g łososia wędzonego pokrój w paski szerokości ok. 1 cm.",
  "Wbij 4 jajka do miski i roztrzep widelcem ze szczyptą pieprzu. Soli dodaj bardzo mało lub wcale, bo łosoś jest słony.",
  "Roztop łyżeczkę masła na patelni na małym ogniu. Wlej jajka i mieszaj powoli szpatułką od brzegów do środka przez 2–3 min, aż utworzą się miękkie, kremowe grudki.",
  "Zdejmij patelnię z ognia, gdy jajecznica jest jeszcze lekko wilgotna – dojdzie od ciepła patelni. Wmieszaj łososia i połowę szczypiorku.",
  "Przełóż na talerz, posyp resztą szczypiorku i podawaj od razu z 2 kromkami chleba.",
  "💡 Łosoś dodany na sam koniec zachowuje delikatny smak; po długim smażeniu robi się suchy."
],
"Pieczone jabłka z cynamonem, skyrem i granolą": [
  "Nagrzej piekarnik do 190°C (góra-dół) i ustaw ruszt na środkowym poziomie.",
  "2 jabłka umyj, wytnij gniazda nasienne i pokrój każde w ósemki (skórkę możesz zostawić). 20 g orzechów włoskich grubo posiekaj.",
  "Ułóż jabłka w naczyniu żaroodpornym lub na blasze wyłożonej papierem do pieczenia i posyp ½ łyżeczki cynamonu. Dolej 2 łyżki wody na dno naczynia, żeby jabłka się nie przypaliły.",
  "Piecz 20 min, aż jabłka zmiękną (nóż wchodzi bez oporu) i lekko się zrumienią. Wersja na patelni: przykryj i duś na małym ogniu 8–10 min, mieszając raz.",
  "Przełóż ciepłe jabłka do miski, dodaj 300 g skyru i posyp 40 g granoli oraz orzechami.",
  "Polej 1 łyżeczką miodu i jedz od razu.",
  "💡 Pieczone jabłka możesz przygotować dzień wcześniej, odgrzać 1 min w mikrofali i dodać skyr dopiero na koniec."
],
"Kanapki z hummusem, szynką z indyka i ogórkiem": [
  "Ogórek umyj i pokrój w cienkie plasterki. Pomidor umyj, wytnij gniazdo nasienne i pokrój w plasterki grubości ok. 5 mm.",
  "Posmaruj 4 kromki chleba 60 g hummusu, rozprowadzając go równomiernie aż do brzegów.",
  "Na dwóch kromkach ułóż 100 g szynki drobiowej, plasterki ogórka i pomidora. Dopraw szczyptą pieprzu i szczyptą soli.",
  "Przykryj pozostałymi kromkami (stroną z hummusem do dołu), lekko dociśnij i przekrój na pół. Podawaj od razu."
],
"Racuchy z jabłkami i skyrem": [
  "Jabłko umyj, obierz, wytnij gniazdo nasienne i pokrój w cienkie plasterki lub drobną kostkę ok. 5 mm.",
  "W misce wymieszaj 60 g mąki, 2 jajka, 150 g jogurtu naturalnego i szczyptę soli. Mieszaj trzepaczką, aż nie będzie grudek – ciasto ma być gęste i powoli spadać z łyżki. Wmieszaj jabłko.",
  "Rozgrzej na średnim ogniu patelnię i wlej łyżkę oleju. Nakładaj ciasto łyżką, formując racuchy o średnicy ok. 6–7 cm.",
  "Smaż po 2 min z każdej strony na złoty kolor. Odwracaj, gdy brzegi się zetną, a spód się zrumieni. Nie zwiększaj ognia, żeby środek zdążył się upiec.",
  "Gotowe racuchy odłóż na papierowy ręcznik, żeby odsączyć tłuszcz.",
  "Podawaj ciepłe z 200 g skyru. Możesz posypać je odrobiną cynamonu."
],
"Szejk śniadaniowy bananowo-owsiany z masłem orzechowym": [
  "Banana obierz i pokrój w grube plastry. Dla bardziej schłodzonego szejka użyj banana zamrożonego wcześniej w plasterkach.",
  "Do pojemnika blendera wlej 400 ml mleka, a następnie dodaj banana, 60 g płatków owsianych, 30 g odżywki białkowej i 15 g masła orzechowego.",
  "Miksuj 1–2 min na najwyższych obrotach, aż płatki zostaną całkowicie rozdrobnione, a szejk będzie gładki i jednolity, bez grudek.",
  "Przelej do wysokiej szklanki i wypij od razu. Jeśli postoi kilka minut, zgęstnieje – wtedy wymieszaj go z odrobiną mleka.",
  "💡 Rozdrobnione płatki szybko pęcznieją, więc szejk nie nadaje się do zrobienia dzień wcześniej."
],
"Placki z cukinii z jogurtem czosnkowym": [
  "Cukinię umyj, odetnij końcówki i zetrzyj na tarce o grubych oczkach. Przełóż do miski, wymieszaj z ½ łyżeczki soli i odstaw na 10 min.",
  "W tym czasie ząbek czosnku przeciśnij przez praskę i wymieszaj ze 150 g jogurtu greckiego i szczyptą soli. Odstaw do lodówki. 30 g parmezanu zetrzyj drobno.",
  "Cukinię mocno odciśnij w dłoniach lub w czystej ściereczce – ma być sucha, inaczej placki się rozpadną. Przełóż do czystej miski.",
  "Dodaj 2 jajka, 50 g mąki, parmezan i szczyptę pieprzu i wymieszaj na gęstą masę.",
  "Rozgrzej łyżkę oleju na patelni na średnim ogniu. Nakładaj masę łyżką, formując placki o średnicy ok. 7 cm, i lekko je spłaszcz.",
  "Smaż po 3 min z każdej strony, aż się zarumienią i zetną. Odsącz na papierowym ręczniku i podawaj ciepłe z jogurtem czosnkowym.",
  "💡 Placki są dobre także na zimno; w pojemniku w lodówce wytrzymają 2 dni."
],
"Tortilla hiszpańska (frittata z ziemniakami)": [
  "300 g ziemniaków obierz, umyj i pokrój w cienkie plasterki grubości ok. 3 mm. Cebulę obierz i pokrój w cienkie piórka.",
  "Rozgrzej na średnim ogniu łyżkę oliwy na patelni o średnicy ok. 22–24 cm (najlepiej z pokrywką i powłoką nieprzywierającą). Wrzuć ziemniaki z cebulą i szczyptą soli.",
  "Smaż 10 min, często mieszając, aż ziemniaki zmiękną (nóż wchodzi łatwo) i delikatnie się zrumienią, a cebula się zeszkli.",
  "W misce roztrzep 4 jajka ze szczyptą soli i szczyptą pieprzu. Dodaj gorące ziemniaki, wymieszaj i odstaw na 2 min.",
  "Wlej masę na patelnię, wyrównaj i posyp 30 g startego sera żółtego. Zmniejsz ogień do małego, przykryj i smaż 8–10 min, aż jajka się zetną, a wierzch przestanie być płynny.",
  "Przewróć tortillę na talerz i przesuń z powrotem na patelnię, żeby zrumienić drugą stronę przez 2 min. Pokrój w trójkąty i podawaj.",
  "💡 Tortilla smakuje również na zimno; w lodówce wytrzyma 2 dni."
],
"Miska skyru z borówkami, bananem i orzechami": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm. 100 g borówek opłucz i osusz; mrożone rozmroź. 30 g orzechów włoskich grubo posiekaj.",
  "Przełóż 300 g skyru do miski i wyrównaj wierzch.",
  "Na skyr wyłóż banana i borówki, a obok posyp 30 g płatków owsianych i orzechami.",
  "Polej 1 łyżką miodu i jedz od razu. Jeśli lubisz chrupkość, płatki owsiane wcześniej podprażaj 2–3 min na suchej patelni.",
  "💡 Nie mieszaj wszystkiego przed jedzeniem, jeśli chcesz zachować chrupkość płatków i orzechów."
],
"Kanapki caprese z mozzarellą": [
  "125 g mozzarelli odsącz z zalewy, osusz papierowym ręcznikiem i pokrój w plasterki grubości ok. 5 mm.",
  "Pomidory umyj, wytnij zielone miejsce przy szypułce i pokrój w plasterki grubości ok. 5 mm. Odsącz je na ręczniku papierowym z nadmiaru soku. Bazylię opłucz i osusz.",
  "Opiecz 4 kromki chleba w tosterze lub na suchej patelni po 1–2 min z każdej strony, aż będą chrupiące.",
  "Na dwóch kromkach ułóż naprzemiennie plastry mozzarelli i pomidora, dodaj listki bazylii. Dopraw szczyptą soli i szczyptą pieprzu, skrop łyżeczką oliwy.",
  "Przykryj pozostałymi kromkami lub zostaw kanapki otwarte. Podawaj od razu, żeby chleb nie rozmókł."
],
"Jajka na miękko z grzankami i serkiem wiejskim": [
  "Zagotuj w garnku ok. 1 litr wody. 4 jajka wyjmij z lodówki wcześniej, żeby skorupki nie pękły od różnicy temperatur.",
  "Opuść jajka łyżką do wrzątku i gotuj 5–6 min od momentu wrzucenia, na średnim ogniu, żeby woda lekko bulgotała. Przy 5 min żółtko będzie płynne, przy 6 min lekko gęstsze.",
  "Wyjmij jajka łyżką i zalej zimną wodą na 30 sekund, żeby przestały się gotować.",
  "W tym czasie opiecz 3 kromki chleba w tosterze, posmaruj je łyżeczką masła i pokrój w paski szerokości ok. 2 cm. Pomidor umyj i pokrój w plasterki.",
  "Jajka wstaw do kieliszków lub podstawek i ostrożnie odetnij czubek skorupki. Posól i popieprz.",
  "Podawaj z grzankami do maczania, 100 g serka wiejskiego i plasterkami pomidora."
],
"Pancakes proteinowe z borówkami": [
  "W misce wymieszaj 60 g mąki z 30 g odżywki białkowej. W drugiej roztrzep 1 jajko z 200 ml mleka.",
  "Wlej płynne składniki do suchych i mieszaj trzepaczką lub widelcem tylko do połączenia – kilka drobnych grudek nie przeszkadza. Ciasto ma być gęste i powoli spływać z łyżki.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją łyżeczką oleju, a nadmiar zetrzyj papierowym ręcznikiem.",
  "Wlewaj po ok. 3 łyżki ciasta, formując placki o średnicy 8–10 cm. Smaż ok. 2 min, aż na wierzchu pojawią się bąbelki, a brzegi się zetną.",
  "Odwróć szpatułką i smaż jeszcze 1–2 min na złoty kolor. Jeśli placki ciemnieją za szybko, zmniejsz ogień.",
  "Ułóż pancakes na talerzu, dodaj 100 g borówek i polej 1 łyżką miodu.",
  "💡 Gotowe pancakes możesz po wystudzeniu zamrozić – odgrzewaj w tosterze."
],
"Kanapki z pastą z twarogu i tuńczyka": [
  "Tuńczyka z puszki dokładnie odsącz na sitku, odciskając płyn łyżką. Szczypiorek umyj i posiekaj drobno. Pomidor pokrój w plasterki grubości ok. 5 mm.",
  "W misce rozgnieć widelcem 150 g twarogu z tuńczykiem i 1 łyżką jogurtu naturalnego na w miarę gładką pastę.",
  "Wmieszaj szczypiorek, dopraw szczyptą soli i szczyptą pieprzu. Spróbuj i w razie potrzeby dopraw jeszcze raz.",
  "Opiecz 4 kromki chleba w tosterze lub na suchej patelni, a następnie rozsmaruj na nich pastę grubą warstwą.",
  "Podawaj z plasterkami pomidora ułożonymi na wierzchu lub obok.",
  "💡 Pasta zachowa świeżość 2 dni w pojemniku w lodówce."
]
});
Object.assign(KROKI_PELNE, {
"Miska z komosą ryżową, jajkiem i awokado": [
  "Przepłucz 60 g komosy ryżowej na drobnym sitku pod zimną wodą przez ok. 1 min, żeby pozbyć się gorzkiej warstwy. Wsyp do garnka, dodaj 120 ml wody i szczyptę soli.",
  "Zagotuj, zmniejsz ogień na mały, przykryj i gotuj 15 min, aż woda zostanie wchłonięta, a ziarna będą miękkie z widocznym białym „ogonkiem”. Zdejmij z ognia i zostaw pod przykryciem na 5 min.",
  "W tym czasie zagotuj wodę w osobnym garnku, delikatnie opuść łyżką 2 jajka i gotuj 6 min, aż białko będzie ścięte, a żółtko płynne lub lekko gęste. Zalej zimną wodą na 1 min i obierz.",
  "50 g szpinaku opłucz i osusz. Pomidor umyj i pokrój w kostkę ok. 1 cm. Pół awokado obierz i pokrój w cienkie plastry.",
  "Rozluźnij komosę widelcem. Ułóż ją w misce na szpinaku, dodaj pomidor, awokado i przekrojone na pół jajka.",
  "Pokrusz 50 g fety na wierzch, dopraw szczyptą pieprzu i odrobiną soli. Jeśli masz, skrop cytryną lub oliwą."
],
"Słone tosty francuskie z serem i szynką": [
  "W głębokim talerzu roztrzep 3 jajka ze 100 ml mleka, szczyptą soli i szczyptą pieprzu.",
  "Na dwóch kromkach chleba tostowego ułóż razem 40 g sera żółtego i 50 g szynki, dzieląc je po równo (po 20 g sera i 25 g szynki na kromkę). Przykryj pozostałymi dwiema kromkami i lekko dociśnij, tworząc 2 kanapki.",
  "Zanurz każdą kanapkę w masie jajecznej na ok. 15 sekund z każdej strony, żeby chleb nasiąkł, ale się nie rozpadł.",
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Połóż kanapki i smaż po 3 min z każdej strony na złoty kolor, aż jajko się zetnie.",
  "Jeśli ser nie jest jeszcze roztopiony, zmniejsz ogień i przykryj patelnię na 1 min.",
  "Przekrój kanapki po przekątnej i podawaj od razu, na ciepło."
],
"Chlebek bananowy proteinowy": [
  "Nagrzej piekarnik do 180°C (góra-dół) i ustaw ruszt na środkowym poziomie. Małą keksówkę (ok. 20 cm) wyłóż papierem do pieczenia lub wysmaruj olejem.",
  "60 g płatków owsianych zmiel w blenderze lub młynku na mąkę, ok. 30 sekund.",
  "2 banany obierz i rozgnieć widelcem w dużej misce na gładką masę. Dodaj 2 jajka i łyżeczkę oleju, wymieszaj trzepaczką.",
  "Wsyp zmielone płatki i 30 g odżywki białkowej i mieszaj tylko do połączenia – zbyt długie mieszanie sprawi, że chlebek będzie gumowaty.",
  "Przełóż ciasto do keksówki, wyrównaj wierzch i piecz 35–40 min, aż drewniany patyczek wbity w środek wyjdzie suchy, a wierzch się zarumieni. Jeśli wierzch ciemnieje za szybko, przykryj go folią aluminiową.",
  "Odstaw w formie na 10 min, potem wyjmij i pokrój. Najlepiej smakuje jeszcze ciepły.",
  "💡 Po wystudzeniu zawiń chlebek w folię – wytrzyma 3 dni w lodówce; pojedyncze kromki możesz zamrozić."
],
"Zielona szakszuka ze szpinakiem i fetą": [
  "Cebulę obierz i posiekaj w drobną kostkę. Cukinię umyj, odetnij końcówki i zetrzyj na tarce o grubych oczkach. 150 g szpinaku opłucz i osusz.",
  "Rozgrzej łyżeczkę oliwy na patelni z pokrywką na średnim ogniu. Smaż cebulę 3 min, aż się zeszkli.",
  "Dodaj startą cukinię i smaż 3 min, mieszając, aż odparuje większość wody. Dopraw ¼ łyżeczki soli i szczyptą pieprzu.",
  "Wrzuć szpinak i duś 3 min, aż zwiędnie i kilkukrotnie zmniejszy objętość.",
  "Zrób łyżką 4 wgłębienia w warzywach i wbij do każdego po jajku. Posól jajka szczyptą soli, przykryj i gotuj na małym ogniu 5–6 min, aż białko się zetnie, a żółtko będzie płynne lub lekko gęste.",
  "Posyp pokruszoną fetą (50 g) i podawaj prosto z patelni z 2 kromkami chleba do maczania."
],
"Bułka z jajkiem, serem i szynką": [
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Wbij 2 jajka i smaż 2–3 min, aż białko się zetnie. Delikatnie przebij żółtka widelcem, przewróć jajka i smaż jeszcze 1 min, aż żółtka się zetną. Posól.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm.",
  "Przekrój 2 bułki wzdłuż. Na dolnych połówkach ułóż razem 60 g szynki (po 30 g na bułkę), po plastrze sera żółtego, jajko i plasterki pomidora.",
  "Przykryj górnymi połówkami. Jeśli chcesz zjeść bułki na ciepło, wstaw je na 3 min do piekarnika nagrzanego do 180°C, aż ser się roztopi.",
  "Podawaj od razu, dopóki jajko jest ciepłe, a bułka chrupiąca."
],
"Musli z kefirem, bananem i orzechami": [
  "Banana obierz i pokrój w plasterki. 20 g orzechów włoskich grubo posiekaj.",
  "Do wysokiego kubka lub shakera wlej 400 ml kefiru, dodaj 30 g odżywki białkowej i zmiksuj blenderem ręcznym lub energicznie wstrząśnij przez 30 sekund, aż nie będzie grudek.",
  "Wsyp 60 g musli do miski i zalej kefirem z odżywką. Wymieszaj.",
  "Na wierzch ułóż banana i orzechy. Jedz od razu, jeśli lubisz chrupiące musli, albo po 5 min, jeśli wolisz miękkie.",
  "💡 Kefir możesz zastąpić jogurtem pitnym; jeśli kefir jest bardzo kwaśny, dodaj łyżeczkę miodu."
],
"Ryż na mleku z jabłkiem i cynamonem": [
  "Przepłucz 70 g ryżu na sitku pod zimną wodą, aż woda będzie prawie przejrzysta.",
  "W garnku z grubym dnem zagotuj 400 ml mleka na średnim ogniu, pilnując, żeby nie wykipiało. Wsyp ryż, zmniejsz ogień na mały i gotuj 20 min pod przykryciem, często mieszając, żeby ryż nie przywarł do dna.",
  "W tym czasie jabłko umyj, wytnij gniazdo nasienne i zetrzyj na tarce o grubych oczkach.",
  "Dodaj jabłko i ½ łyżeczki cynamonu do ryżu i gotuj jeszcze 3–5 min, aż ryż będzie miękki, a mleko częściowo się wchłonie i zrobi się kremowa konsystencja.",
  "Zdejmij z ognia i odczekaj 1 min. Wsyp 30 g odżywki białkowej, dodaj 1 łyżeczkę miodu i szybko wymieszaj. Jeśli jest za gęsto, dolej łyżkę mleka.",
  "Przełóż do miski i posyp odrobiną cynamonu. Jedz na ciepło."
],
"Sernik owsiany z mikrofali": [
  "Do blendera lub wysokiego naczynia włóż 200 g twarogu, 1 jajko, 40 g płatków owsianych i 1 łyżkę miodu. Miksuj 1 min na gładką, jednolitą masę, zgarniając ją ze ścianek.",
  "Przelej masę do miseczki lub kubka o pojemności ok. 400 ml, który nadaje się do mikrofali, wysmarowanego odrobiną masła lub oleju.",
  "Podgrzewaj w mikrofali na pełnej mocy w dwóch turach: 2 min, a po sprawdzeniu jeszcze 1,5 min – dzięki temu masa nie wykipi. Sernik jest gotowy, gdy brzegi są ścięte, a środek tylko lekko drży.",
  "Wersja z piekarnika: piecz w 180°C (góra-dół) przez ok. 25 min, aż wierzch się zetnie.",
  "Odstaw na 5 min, żeby sernik się związał. 100 g malin opłucz i osusz.",
  "Podawaj z malinami i 15 g masła orzechowego, które możesz lekko podgrzać, żeby było płynne i łatwo się rozlewało."
],
"Pasta twarogowa z awokado i jajkiem na grahamce": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "W tym czasie przekrój pół awokado, wyjmij pestkę i wydrąż miąższ łyżką. Szczypiorek umyj i posiekaj drobno.",
  "W misce rozgnieć widelcem 150 g twarogu z awokado na jednolitą, lekko grudkowatą pastę.",
  "Jajka posiekaj lub pokrusz widelcem i dodaj do pasty razem ze szczypiorkiem. Dopraw szczyptą soli i szczyptą pieprzu, wymieszaj i spróbuj.",
  "Przekrój bułkę grahamkę wzdłuż i, jeśli chcesz, opiecz ją 2 min w tosterze. Rozłóż pastę na bułce i podawaj od razu.",
  "💡 Kilka kropel soku z cytryny w paście zapobiegnie ciemnieniu awokado."
],
"Owsianka na słono z jajkiem i parmezanem": [
  "W garnku zagotuj 150 ml wody ze szczyptą soli. Wsyp 70 g płatków owsianych, zmniejsz ogień i gotuj 3–4 min, mieszając, aż płatki wchłoną wodę i owsianka zgęstnieje. Zdejmij z ognia i przykryj.",
  "W tym czasie 50 g szynki pokrój w paski. 30 g parmezanu zetrzyj drobno. 50 g szpinaku opłucz i osusz.",
  "Rozgrzej łyżeczkę oliwy na patelni na średnim ogniu. Wrzuć szynkę i smaż 1–2 min, aż się lekko zrumieni. Dodaj szpinak i mieszaj ok. 1 min, aż zwiędnie. Przełóż na talerz.",
  "Na tej samej patelni usmaż 2 jajka: wbij je i smaż 3 min, aż białko się zetnie, a żółtka pozostaną płynne. Posól.",
  "Owsiankę przełóż do miski, na wierzch połóż szynkę ze szpinakiem i jajka. Posyp parmezanem i szczyptą pieprzu.",
  "💡 Płatki ugotowane na wodzie mają neutralny smak i dobrze pasują do wytrawnych dodatków."
],
"Omlet z wędzonym kurczakiem i papryką": [
  "Paprykę umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm. 80 g wędzonego kurczaka pokrój w kostkę ok. 1 cm. 30 g sera żółtego zetrzyj na tarce.",
  "Roztrzep 4 jajka w misce ze szczyptą pieprzu i szczyptą soli.",
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Smaż paprykę 3 min, aż lekko zmięknie. Dodaj kurczaka i podgrzewaj 1 min.",
  "Zmniejsz ogień do małego. Wlej jajka równomiernie na patelnię, posyp serem, przykryj i smaż 4 min, aż omlet się zetnie, a wierzch przestanie być płynny.",
  "Złóż omlet na pół i przełóż na talerz. Podawaj z bułką, którą możesz wcześniej lekko podpiec w tosterze."
],
"Kanapki z pastą z makreli i twarogu": [
  "100 g makreli wędzonej rozdziel na filety, zdejmij skórę i usuń wszystkie ości, sprawdzając palcami. Przełóż do miski i rozdrobnij widelcem.",
  "Ogórka kiszonego pokrój w drobną kostkę ok. 3 mm i odciśnij z nadmiaru soku. Szczypiorek umyj i posiekaj.",
  "Dodaj do makreli 100 g twarogu i rozgnieć widelcem na w miarę jednolitą pastę. Wmieszaj ogórka i szczypiorek.",
  "Dopraw szczyptą pieprzu, a sól dodaj dopiero po spróbowaniu – makrela i ogórek są już słone.",
  "Opiecz 4 kromki chleba w tosterze lub na suchej patelni i rozsmaruj na nich pastę. Podawaj od razu.",
  "💡 Pasta przechowywana w pojemniku w lodówce wytrzyma do 2 dni."
],
"Pierogi leniwe z jogurtem i miodem": [
  "Postaw duży garnek z wodą na dużym ogniu i dodaj łyżeczkę soli. W tym czasie rozgnieć 250 g twarogu widelcem na drobne okruchy, a dla gładszego ciasta przeciśnij go przez praskę do ziemniaków.",
  "Dodaj 1 jajko, ok. 40 g mąki (z 60 g) i szczyptę soli. Wymieszaj, a następnie zagnieć miękkie ciasto, które lekko klei się do rąk. Jeśli klei się zbyt mocno, dosyp odrobinę mąki, ale niewiele, bo pierogi będą twarde.",
  "Resztę mąki (ok. 20 g) wysyp na blat. Podziel ciasto na 2 części i uformuj z każdej wałek o średnicy ok. 2 cm. Pokrój ukośnie na kawałki długości ok. 2 cm.",
  "Gdy woda się zagotuje, zmniejsz ogień, żeby wrzała delikatnie. Wrzuć pierogi partiami i gotuj 2 min od wypłynięcia na powierzchnię. Wyjmij łyżką cedzakową i odcedź.",
  "Przełóż pierogi na talerz i polej łyżeczką roztopionego masła, żeby się nie posklejały.",
  "Podawaj ze 150 g jogurtu naturalnego polanego 1 łyżką miodu."
],
"Kuskus na słodko z truskawkami i migdałami": [
  "W rondelku podgrzej 250 ml mleka, aż zacznie parować i na brzegach pojawią się pierwsze bąbelki, ale nie dopuść do wrzenia.",
  "Wsyp 70 g kuskusu do miski i zalej gorącym mlekiem. Wymieszaj, przykryj talerzem i odstaw na 5 min, aż kuskus wchłonie mleko.",
  "W tym czasie 100 g truskawek opłucz, odetnij szypułki i pokrój w plasterki. 15 g migdałów grubo posiekaj.",
  "Rozluźnij kuskus widelcem. Wsyp 30 g odżywki białkowej i mieszaj energicznie, żeby nie zrobiły się grudki.",
  "Wyłóż na wierzch truskawki i migdały. Jedz od razu, na ciepło.",
  "💡 Jeśli lubisz słodsze śniadanie, dodaj łyżeczkę miodu lub odrobinę cukru waniliowego (jeśli masz)."
],
"Omlet biszkoptowy z dżemem, skyrem i bananem": [
  "Rozdziel 3 jajka: białka włóż do czystej, suchej miski (bez śladu tłuszczu), a żółtka do osobnej miseczki. Banana obierz i pokrój w plasterki.",
  "Ubij białka ze szczyptą soli mikserem na sztywną pianę, aż nie będą spadać po odwróceniu miski. Dodaj żółtka i 20 g mąki i delikatnie wmieszaj szpatułką, od dołu do góry, żeby nie stracić puszystości.",
  "Rozgrzej na średnim ogniu patelnię z pokrywką i roztop łyżeczkę masła, następnie zmniejsz ogień do małego. Wyłóż masę i wyrównaj.",
  "Przykryj i smaż 5 min, aż omlet urośnie, wierzch się zetnie, a spód lekko się zarumieni. Nie odkrywaj patelni przez pierwsze 3 min, bo omlet opadnie.",
  "Przełóż na talerz, posmaruj jedną połowę 30 g dżemu i złóż na pół.",
  "Podawaj od razu z 200 g skyru i plasterkami banana."
],
"Owsianka z masłem orzechowym i dżemem": [
  "Wsyp 80 g płatków owsianych do garnka, zalej 300 ml mleka i dodaj szczyptę soli.",
  "Podgrzewaj na średnim ogniu, mieszając, aż mleko zacznie wrzeć. Zmniejsz ogień i gotuj 3–4 min, aż płatki zmiękną, a owsianka zgęstnieje do kremowej konsystencji.",
  "Przełóż owsiankę do miski i wmieszaj 150 g skyru, aż się połączy. Jeśli jest za gęsta, dolej łyżkę mleka.",
  "Na wierzch nałóż 20 g masła orzechowego i 20 g dżemu, a łyżką narysuj z nich wzorek.",
  "Jedz od razu, na ciepło, zanim masło orzechowe się rozpłynie."
],
"Chałka z twarogiem i dżemem + kubek mleka": [
  "150 g twarogu rozgnieć widelcem w miseczce na gładką, kremową masę. Jeśli jest zbyt suchy, dodaj łyżkę mleka.",
  "Ułóż 3 kromki chałki na talerzu. Jeśli chcesz, opiecz je 1 min w tosterze, żeby były lekko chrupiące.",
  "Rozsmaruj twaróg równomiernie na kromkach, a na wierzch nałóż 30 g dżemu.",
  "Podawaj z kubkiem 250 ml mleka, ciepłego lub zimnego, według uznania. To szybkie śniadanie z dużą porcją białka."
],
"Jajko w chlebie z serem": [
  "Z każdej z 3 kromek chleba wytnij w środku okrągły otwór o średnicy ok. 6 cm za pomocą szklanki. Wycięte kółka zachowaj. 30 g sera żółtego zetrzyj. Pomidor pokrój w plasterki.",
  "Rozgrzej na średnim ogniu dużą patelnię i roztop na niej łyżeczkę masła. Połóż kromki z otworami i wycięte kółka i opiekaj 1 min, aż spód się zrumieni.",
  "Wbij po jednym jajku do każdego otworu, posól szczyptą soli i pieprzu. Posyp startym serem.",
  "Zmniejsz ogień do małego, przykryj i smaż 3–4 min, aż białko się zetnie, a żółtko pozostanie płynne lub lekko gęste – zależnie od tego, jak lubisz.",
  "Podważ szpatułką i przełóż na talerz. Podawaj od razu z kółkami chleba do maczania i plasterkami pomidora."
],
"Jajecznica z pomidorami i fetą": [
  "2 pomidory umyj, wytnij gniazda nasienne i pokrój w kostkę ok. 1,5 cm. 40 g fety pokrusz palcami.",
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Wrzuć pomidory i smaż 2 min, mieszając, aż puszczą sok i lekko zmiękną.",
  "Wbij 4 jajka do miski i roztrzep widelcem ze szczyptą pieprzu. Wlej na patelnię i zmniejsz ogień do małego.",
  "Mieszaj powoli szpatułką od brzegów do środka 2–3 min, aż jajka utworzą miękkie grudki. Zdejmij z ognia, gdy jajecznica jest jeszcze lekko wilgotna.",
  "Posyp fetą i delikatnie wymieszaj. Soli dodaj niewiele albo wcale, bo feta jest słona.",
  "Podawaj od razu z 2 kromkami chleba, najlepiej lekko opieczonego."
],
"Bajgle z łososiem wędzonym, serkiem i jajkiem": [
  "2 bajgle przekrój poziomo na pół i podpiecz przekrojem do dołu na suchej patelni na średnim ogniu przez 2 min, aż się lekko zrumienią (lub w tosterze).",
  "Pół ogórka umyj i pokrój w cienkie plasterki. 80 g łososia wędzonego rozdziel na kawałki.",
  "Na tej samej lub czystej patelni usmaż 2 jajka sadzone: skrop patelnię kilkoma kroplami oleju, wbij jajka i smaż 3 min, aż białko się zetnie, a żółtka pozostaną płynne. Posól.",
  "Posmaruj dolne połówki bajgli 40 g serka śmietankowego, ułóż plasterki ogórka i łososia, a na wierzch połóż jajko sadzone.",
  "Skrop 1 łyżeczką soku z cytryny, dodaj szczyptę pieprzu i przykryj górnymi połówkami bajgli. Podawaj od razu."
],
"Croissant z szynką i serem + jajecznica": [
  "Pomidor umyj i pokrój w plasterki. Croissanta przekrój wzdłuż, nie do końca. Do środka włóż 60 g szynki i plaster sera żółtego.",
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Wbij 3 jajka, wymieszaj i smaż na małym ogniu 2–3 min, mieszając szpatułką, aż zetną się w miękkie grudki. Dopraw szczyptą soli i pieprzu. Przełóż na talerz.",
  "Na tej samej patelni, bez dodatkowego tłuszczu, połóż napełnionego croissanta i przykryj pokrywką. Podgrzewaj na małym ogniu 2–3 min, aż ser się roztopi, a croissant będzie ciepły.",
  "W tym czasie opiecz 1 kromkę chleba w tosterze lub na suchej patelni.",
  "Podawaj croissanta z jajecznicą, kromką chleba i plasterkami pomidora."
],
"Owsianka z serkiem waniliowym i wiśniami": [
  "Wsyp 70 g płatków owsianych do garnka i zalej 250 ml mleka. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 15 g odżywki białkowej, energicznie mieszając, żeby nie powstały grudki.",
  "100 g świeżych wiśni odpestkuj. Mrożone podgrzej w rondelku 2 min z łyżką wody, aż puszczą sok. 15 g orzechów włoskich grubo posiekaj.",
  "Przełóż owsiankę do miski, dodaj 150 g serka homogenizowanego i delikatnie wymieszaj.",
  "Na wierzch wyłóż wiśnie, posyp orzechami i polej 1 łyżeczką miodu."
],
"Płatki kukurydziane z mlekiem, skyrem i bananem": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm. 15 g orzechów włoskich grubo posiekaj.",
  "Wsyp 60 g płatków kukurydzianych do miski i zalej 300 ml zimnego mleka tuż przed jedzeniem, żeby nie rozmokły.",
  "W drugiej misce wyłóż 200 g skyru, dodaj plasterki banana i orzechy.",
  "Jedz oba dania obok siebie albo wymieszaj wszystko w jednej misce, jeśli wolisz.",
  "💡 Jeśli skyr jest zbyt kwaśny, dodaj do niego łyżeczkę miodu."
],
"Shake proteinowy ze sklepu + bułki z szynką": [
  "Napój proteinowy (330 ml) wstaw do lodówki wcześniej, żeby był dobrze schłodzony. Przed otwarciem mocno nim potrząśnij.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm.",
  "Przekrój 2 bułki wzdłuż. Na dolnych połówkach ułóż razem 80 g szynki (po 40 g na bułkę), po plastrze sera żółtego i plasterki pomidora. Posyp szczyptą pieprzu.",
  "Przykryj górnymi połówkami i lekko dociśnij.",
  "Podawaj od razu z napojem – to śniadanie bez gotowania z dużą porcją białka."
],
"Tosty francuskie z ricottą i malinami": [
  "W szerokim, płytkim naczyniu roztrzep 2 jajka ze 100 ml mleka i 15 g odżywki białkowej, aż odżywka całkowicie się rozpuści, bez grudek.",
  "Rozgrzej na średnim ogniu dużą patelnię i roztop na niej łyżeczkę masła. Maczaj 4 kromki chleba tostowego po 10–15 sekund z każdej strony, tak żeby nasiąkły, ale się nie rozpadły. Nadmiar masy pozwól ściec.",
  "Smaż po 2 min z każdej strony, aż się zarumienią na złoto. Jeśli patelnia jest mała, smaż po 2 kromki naraz, a masło dolewaj w miarę potrzeby.",
  "100 g malin opłucz i osusz; mrożone rozmroź.",
  "Ułóż tosty na talerzu i rozsmaruj na nich 100 g ricotty. Dodaj maliny i polej 1 łyżką syropu klonowego.",
  "Podawaj od razu, gdy tosty są jeszcze ciepłe i chrupiące na brzegach."
],
"Jajecznica z kiełbasą i cebulką + chleb": [
  "60 g kiełbasy pokrój w kostkę ok. 1 cm. Cebulę obierz i pokrój w drobną kostkę. Pomidor pokrój w plasterki.",
  "Roztop łyżeczkę masła na patelni na średnim ogniu. Wrzuć kiełbasę i cebulę i smaż 3–4 min, mieszając, aż cebula się zeszkli, a kiełbasa lekko się zrumieni.",
  "Wbij 4 jajka do miseczki i krótko roztrzep widelcem. Zmniejsz ogień do małego, wlej jajka na patelnię i mieszaj szpatułką 2–3 min, aż się zetną w miękkie grudki.",
  "Dopraw szczyptą pieprzu i ostrożnie szczyptą soli, bo kiełbasa jest słona.",
  "Podawaj od razu z 2 kromkami chleba i plasterkami pomidora."
],
"Parówki z jajkiem sadzonym i serkiem wiejskim": [
  "Zagotuj wodę w rondelku. Zdejmij go z ognia, wrzuć 3 parówki i podgrzewaj pod przykryciem 5 min. Woda nie powinna wrzeć, bo parówki popękają.",
  "W tym czasie rozgrzej łyżeczkę oleju na patelni na średnim ogniu. Wbij 2 jajka i smaż 3 min, aż białko się zetnie, a żółtka pozostaną płynne lub lekko gęste. Posól szczyptą soli.",
  "Ogórka kiszonego pokrój w plasterki lub słupki. 2 kromki chleba możesz opiec w tosterze.",
  "Na talerzu ułóż parówki, jajka, chleb, ogórka i 150 g serka wiejskiego.",
  "Dodaj obok 1 łyżeczkę musztardy i podawaj od razu, póki jajka są ciepłe."
],
"Bajgiel śniadaniowy z boczkiem i jajkiem": [
  "30 g boczku pokrój w cienkie paski. Wrzuć na suchą, zimną patelnię i smaż na średnim ogniu 3–4 min, aż się zrumieni i wytopi tłuszcz. Wyjmij na papierowy ręcznik.",
  "Na wytopionym tłuszczu zrób jajecznicę z 3 jajek: roztrzep je ze szczyptą pieprzu, wlej na patelnię na mały ogień i mieszaj 2–3 min, aż się zetną w miękkie grudki. Możesz też usmażyć jajka sadzone, ok. 3 min, aż białko się zetnie.",
  "Bajgla przekrój poziomo na pół i opiekaj przekrojem do dołu 2 min na suchej patelni, aż się zarumieni.",
  "Na dolną połówkę połóż plaster sera żółtego, jajka, boczek i garść rukoli.",
  "Przykryj górną połówką i lekko dociśnij. Podawaj od razu ze szklanką (200 ml) soku pomarańczowego."
],
"Omlet z serem topionym i papryką + pieczywo chrupkie": [
  "40 g sera topionego pokrój w kostkę ok. 1 cm. Paprykę umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 5 mm. 1 łyżkę szczypiorku umyj i posiekaj.",
  "Roztrzep 4 jajka ze szczyptą soli i szczyptą pieprzu i dodaj ser topiony.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą, skrop ją kilkoma kroplami oleju i smaż paprykę 2 min.",
  "Wlej jajka z serem, zmniejsz ogień do małego, przykryj i smaż 4 min, aż omlet się zetnie, a ser się roztopi.",
  "Posyp szczypiorkiem i złóż omlet na pół.",
  "Podawaj z 4 kromkami pieczywa chrupkiego i 150 g serka wiejskiego."
],
"Gofry proteinowe z truskawkami i skyrem": [
  "Nagrzej gofrownicę. 150 g truskawek opłucz, odetnij szypułki i pokrój w plasterki.",
  "W misce wymieszaj 60 g mąki pszennej z 30 g odżywki białkowej. W drugiej roztrzep 2 jajka ze 150 ml mleka i 1 łyżeczką oleju. Połącz oba składniki i mieszaj na gładkie, gęste ciasto, które powoli spływa z łyżki.",
  "Wysmaruj gofrownicę cienko olejem (pędzelkiem lub papierowym ręcznikiem). Wlej porcję ciasta na środek i zamknij.",
  "Piecz 3–4 min, aż gofr będzie złoty, a para przestanie intensywnie wychodzić. Nie otwieraj gofrownicy za wcześnie, bo ciasto się rozerwie.",
  "Wersja na patelni: smaż małe placuszki po 2 min z każdej strony na średnim ogniu.",
  "Podawaj gorące ze 100 g skyru, truskawkami i 1 łyżeczką miodu."
]
});
Object.assign(KROKI_PELNE, {
"Kanapki z pastą z sardynek i jajek": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "Sardynki z puszki odsącz z oleju lub sosu, przełóż do miski i rozgnieć widelcem razem z jajkami na pastę. Jeśli w sardynkach zostały duże ości, wyjmij je lub dokładnie rozgnieć.",
  "1 łyżkę szczypiorku umyj i posiekaj drobno. Pomidor pokrój w plasterki grubości ok. 5 mm.",
  "Do pasty dodaj 1 łyżkę jogurtu naturalnego i szczypiorek, dopraw szczyptą pieprzu i spróbuj, zanim dosolisz – sardynki są słone.",
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni, rozsmaruj na nich pastę i podawaj z plasterkami pomidora."
],
"Czekoladowa owsianka z kremem orzechowym i bananem": [
  "Wsyp 70 g płatków owsianych do garnka, dodaj 10 g kakao i zalej 300 ml mleka. Rozmieszaj, żeby kakao nie zbiło się w grudki.",
  "Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć. Zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wsyp 25 g odżywki białkowej, szybko mieszając, żeby nie zrobiły się grudki.",
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Przełóż owsiankę do miski, na wierzch ułóż banana i nałóż 15 g kremu czekoladowego. Jedz na ciepło."
],
"Serniczki z patelni z borówkami": [
  "250 g twarogu rozgnieć widelcem w misce na drobne okruchy. Dodaj 1 jajko, 1 łyżeczkę cukru i połowę z 40 g mąki (20 g). Wymieszaj na gęstą, lepką masę.",
  "Drugą połowę mąki (pozostałe 20 g) wysyp na talerz. Zwilżonymi dłońmi formuj z masy 6–8 płaskich placuszków o średnicy ok. 6 cm i grubości ok. 1,5 cm. Obtocz je w mące i strzepnij nadmiar.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą i dodaj łyżeczkę oleju. Zmniejsz ogień do małego i ułóż serniczki.",
  "Smaż po 3 min z każdej strony, aż się zarumienią na złoty kolor, a środek się zetnie. Odwracaj delikatnie, szeroką szpatułką.",
  "100 g borówek opłucz i osusz; mrożone rozmroź.",
  "Podawaj serniczki ciepłe ze 150 g serka homogenizowanego i borówkami."
],
"Jaglanka z mango i kokosem": [
  "Przepłucz 70 g kaszy jaglanej na sitku gorącą wodą przez ok. 1 min, żeby pozbyć się goryczki.",
  "Zagotuj 300 ml mleka w garnku na średnim ogniu. Wsyp kaszę, zmniejsz ogień na mały i gotuj 12–15 min pod przykryciem, mieszając co kilka minut, aż kasza będzie miękka, a mleko w większości wchłonięte.",
  "W tym czasie pół mango obierz i pokrój miąższ w kostkę ok. 1 cm.",
  "Zdejmij kaszę z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, energicznie mieszając.",
  "Przełóż do miski, na wierzch wyłóż kostki mango i posyp 10 g wiórków kokosowych.",
  "💡 Wiórki możesz uprażyć 1–2 min na suchej patelni, żeby nabrały aromatu."
],
"Bułki z pasztetem, jajkiem i ogórkiem kiszonym": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "Ogórka kiszonego pokrój w cienkie plasterki. Jajka pokrój w plastry grubości ok. 5 mm.",
  "Przekrój 2 bułki wzdłuż. Posmaruj dolne połówki 60 g pasztetu, dzieląc go po równo.",
  "Ułóż na pasztecie plastry jajka i ogórka, dopraw szczyptą pieprzu i przykryj górnymi połówkami.",
  "Podawaj ze 150 g serka wiejskiego zjedzonego obok – dodaje porcję białka."
],
"Smoothie bowl z ananasem, mango i skyrem": [
  "150 g ananasa i pół mango obierz i pokrój w kostkę ok. 2 cm. Banana obierz. Połowę ananasa i mango odłóż do dekoracji. Najlepiej, żeby owoce były mrożone, bo smoothie będzie gęstsze.",
  "Do blendera włóż 300 g skyru, banana oraz drugą połowę ananasa i mango.",
  "Miksuj 1–2 min, zatrzymując blender i zgarniając owoce ze ścianek, aż powstanie gęsty, kremowy mus. Jeśli blender się zacina, dodaj 1–2 łyżki mleka lub wody.",
  "Przełóż mus do miski i wyrównaj powierzchnię.",
  "Udekoruj odłożonymi kawałkami ananasa i mango, posyp 40 g granoli i 10 g nasion chia. Jedz od razu."
],
"Bagietka z hummusem, jajkiem i szynką": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Rukolę opłucz i osusz. Jajka pokrój w plastry grubości ok. 5 mm.",
  "120 g bagietki przekrój wzdłuż. Jeśli chcesz, opiecz ją 2–3 min w piekarniku nagrzanym do 180°C lub w tosterze, żeby skórka była chrupiąca.",
  "Posmaruj dolną połówkę 50 g hummusu, ułóż rukolę, plasterki pomidora, 50 g szynki i plastry jajek. Dopraw szczyptą soli i pieprzu.",
  "Przykryj górną połówką, lekko dociśnij i w razie potrzeby przekrój na pół. Podawaj od razu."
],
"Burrito śniadaniowe z jajecznicą i fasolą": [
  "100 g fasoli z puszki odsącz na sitku i opłucz pod zimną wodą. Pomidor pokrój w kostkę ok. 1 cm. 40 g sera żółtego zetrzyj na tarce.",
  "Roztrzep 3 jajka ze szczyptą soli i szczyptą pieprzu. Rozgrzej na średnim ogniu patelnię z kilkoma kroplami oleju, wlej jajka i mieszaj szpatułką 2–3 min, aż się zetną w miękkie grudki.",
  "Dodaj fasolę i podgrzewaj 1 min, mieszając. Zdejmij z ognia.",
  "Tortillę podgrzej po 20 sekund z każdej strony na suchej patelni, żeby była elastyczna. Na środku rozłóż jajecznicę z fasolą, ser, pomidor i 1 łyżeczkę ostrego sosu.",
  "Zawiń boki tortilli do środka, a następnie zwiń od dołu w ciasny rulon.",
  "Połóż burrito szwem do dołu na suchej patelni i podgrzewaj po 1 min z każdej strony, aż ser się roztopi, a tortilla lekko się zrumieni. Przekrój na pół i podawaj."
],
"Owsianka nocna z ananasem i kokosem": [
  "Do słoika o pojemności ok. 500 ml wsyp 60 g płatków owsianych, 10 g nasion chia i 15 g odżywki białkowej. Wymieszaj na sucho.",
  "Dodaj 200 g skyru i wlej 150 ml mleka. Mieszaj dokładnie, aż odżywka się rozpuści, a masa będzie jednolita.",
  "150 g ananasa pokrój w kostkę ok. 1 cm, ułóż na wierzchu i posyp 10 g wiórków kokosowych.",
  "Zakręć słoik i wstaw do lodówki na minimum 6 godz., najlepiej na całą noc.",
  "Rano przed jedzeniem wymieszaj lub jedz warstwami. Jeśli owsianka jest zbyt gęsta, dolej 2–3 łyżki mleka.",
  "💡 Owsianka z owocami najlepiej smakuje następnego dnia; do 2 dni w lodówce nie straci smaku."
],
"Kanapki z grillowanym halloumi i jajkiem": [
  "100 g halloumi osusz papierowym ręcznikiem i pokrój w plastry grubości ok. 7 mm. Pomidor pokrój w plasterki, rukolę opłucz i osusz.",
  "Rozgrzej suchą patelnię (najlepiej grillową) na średnim lub dużym ogniu. Połóż plastry halloumi i grilluj po 2 min z każdej strony, aż pojawią się złote paski, a ser zmięknie. Przełóż na talerz.",
  "Na tej samej patelni, dodając kilka kropel oleju, usmaż 2 jajka: smaż 3 min na średnim ogniu, aż białko się zetnie, a żółtka pozostaną płynne lub lekko gęste. Posól szczyptą soli.",
  "Opiecz 3 kromki chleba w tosterze, a potem posmaruj je 1 łyżeczką pesto.",
  "Na chleb ułóż rukolę, pomidor, plastry halloumi i jajko, posyp pieprzem. Podawaj od razu, otwarte lub złożone w kanapki."
],
"Kasza manna z kremem czekoladowym i bananem": [
  "W garnku zagotuj 400 ml mleka na średnim ogniu, pilnując, żeby nie wykipiało.",
  "Zmniejsz ogień i powoli wsypuj 60 g kaszy manny cienkim strumieniem, cały czas energicznie mieszając trzepaczką, żeby nie powstały grudki.",
  "Gotuj 3 min, ciągle mieszając, aż kasza zgęstnieje do konsystencji budyniu.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 25 g odżywki białkowej, szybko mieszając, żeby się rozpuściła.",
  "Banana obierz i pokrój w plasterki. Przełóż kaszę do miski, ułóż banana i nałóż 15 g kremu czekoladowego. Jedz od razu, na ciepło."
],
"Śniadanie w biegu: croissant, skyr pitny i jabłko": [
  "Jabłko umyj i osusz. Jeśli chcesz zabrać je ze sobą, wsyp 30 g nerkowców do małego pojemnika lub woreczka.",
  "Croissanta wyjmij z opakowania. Jeśli masz chwilę, podgrzej go 2 min w piekarniku nagrzanym do 180°C, aż lekko się zarumieni i będzie chrupiący.",
  "350 ml skyru pitnego dobrze wstrząśnij przed otwarciem, żeby się wymieszał.",
  "Zjedz croissanta, popij skyrem, a jabłko i nerkowce zabierz na później. To śniadanie bez gotowania."
],
"Bajgiel z masłem orzechowym i bananem + skyr pitny": [
  "Przekrój bajgla poziomo na pół i opiekaj w tosterze lub na suchej patelni, przekrojem do dołu, na średnim ogniu 2 min, aż się lekko zarumieni.",
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Posmaruj obie połówki bajgla 25 g masła orzechowego, najlepiej gdy bajgiel jest jeszcze ciepły, bo masło łatwiej się wtedy rozsmarowuje.",
  "Ułóż plasterki banana na jednej połówce i przykryj drugą.",
  "Podawaj od razu z 350 ml skyru pitnego."
],
"Pancakes na napoju owsianym z borówkami": [
  "W misce wymieszaj 70 g mąki z 25 g odżywki białkowej. W drugiej roztrzep 2 jajka ze 150 ml napoju owsianego.",
  "Wlej płynne składniki do suchych i mieszaj trzepaczką tylko do połączenia. Ciasto ma być gęste i powoli spływać z łyżki. Odstaw na 5 min.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą i natłuść ją łyżeczką oleju, a nadmiar zetrzyj papierowym ręcznikiem.",
  "Nakładaj po ok. 2 łyżki ciasta, formując małe placuszki o średnicy ok. 7 cm. Smaż po 1–2 min z każdej strony, aż pojawią się bąbelki, a spód się zarumieni.",
  "100 g borówek opłucz i osusz; mrożone rozmroź.",
  "Podawaj pancakes jeszcze ciepłe, z borówkami i 1 łyżką syropu klonowego."
],
"Jajka po turecku na jogurcie z bagietką": [
  "Ząbek czosnku obierz i przeciśnij przez praskę. Wymieszaj z 200 g jogurtu greckiego i szczyptą soli. Rozłóż na głębokim talerzu i zostaw w temperaturze pokojowej.",
  "W szerokim garnku zagotuj wodę, zmniejsz ogień tak, żeby woda delikatnie pyrkała, i dodaj łyżkę octu (jeśli masz). Wbij 3 jajka osobno do miseczek i wlewaj do wody po jednym. Gotuj 3 min, aż białko się zetnie. Wyjmij łyżką cedzakową i osusz na ręczniku. Możesz też usmażyć jajka sadzone.",
  "100 g bagietki pokrój w kromki grubości ok. 2 cm i opiecz 2 min w tosterze lub na suchej patelni.",
  "W małym rondelku roztop łyżeczkę masła na małym ogniu, dodaj ½ łyżeczki ostrej papryki i podgrzewaj 20 sekund, mieszając, aż masło zabarwi się na czerwono.",
  "Połóż jajka na jogurcie, polej czerwonym masłem i posyp szczyptą pieprzu. Podawaj od razu z bagietką do maczania."
],
"Owsianka na napoju sojowym z daktylami i migdałami": [
  "Wsyp 70 g płatków owsianych do garnka i zalej 300 ml napoju sojowego. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć. Zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "W tym czasie z 4 daktyli wyjmij pestki (jeśli są) i pokrój je na małe kawałki. 15 g migdałów grubo posiekaj.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 25 g odżywki białkowej, szybko mieszając.",
  "Dodaj daktyle i szczyptę cynamonu, wymieszaj.",
  "Przełóż do miski i posyp migdałami. Jedz na ciepło.",
  "💡 Daktyle mocno słodzą, więc dodatkowy cukier nie jest potrzebny."
],
"Bajgiel z twarożkiem i pomidorami suszonymi": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Gotuj 9 min od momentu wrzenia, następnie zalej zimną wodą na 3 min i obierz.",
  "20 g pomidorów suszonych odsącz z zalewy (jeśli są w oleju), osusz papierowym ręcznikiem i posiekaj drobno. 1 łyżkę szczypiorku umyj i posiekaj.",
  "Rozgnieć 150 g twarogu widelcem z 2 łyżkami jogurtu naturalnego na kremową pastę. Dodaj pomidory suszone i szczypiorek, dopraw szczyptą soli i pieprzu, po czym spróbuj.",
  "Bajgla przekrój poziomo i opiecz 2 min w tosterze lub na suchej patelni.",
  "Nałóż pastę na bajgla. Jajka przekrój na pół i podawaj obok lub na wierzchu."
],
"Kanapki z pieczonym kurczakiem i awokado": [
  "Pół awokado przekrój, wyjmij pestkę i wydrąż miąższ łyżką. Rozgnieć widelcem z kilkoma kroplami soku z cytryny, szczyptą soli i szczyptą pieprzu.",
  "Pomidor pokrój w plasterki grubości ok. 5 mm. Rukolę opłucz i osusz. 120 g gotowego kurczaka pokrój w cienkie plastry lub rozdrobnij na paski.",
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni po 1–2 min z każdej strony.",
  "Posmaruj chleb pastą z awokado. Ułóż rukolę, plastry kurczaka i plasterki pomidora.",
  "Dopraw szczyptą pieprzu i podawaj od razu, otwarte lub złożone."
],
"Owsianka nocna w słoikach (na zapas)": [
  "Przygotuj tyle słoików o pojemności ok. 400 ml, na ile dni chcesz mieć zapas; poniższe ilości dotyczą jednej porcji. Słoiki umyj i osusz.",
  "Do słoika wsyp 70 g płatków owsianych, 10 g nasion chia i 20 g odżywki białkowej. Dodaj 200 g skyru, wlej 150 ml mleka i dodaj 1 łyżeczkę miodu.",
  "Mieszaj energicznie łyżką, sięgając do dna, aż odżywka się rozpuści, a masa będzie jednolita i bez grudek.",
  "Na wierzch wyłóż 100 g mrożonych owoców. Zakręć słoik.",
  "Wstaw do lodówki na minimum 6 godz., najlepiej na noc. Owoce się rozmrożą i puszczą sok.",
  "Przed jedzeniem wymieszaj. Jeśli jest za gęsto, dodaj łyżkę mleka.",
  "💡 Owsianka w słoiku wytrzyma w lodówce do 4 dni. Jeśli gotujesz na kilka dni, mrożone owoce sprawdzą się lepiej niż świeże."
],
"Muffiny jajeczne z warzywami i szynką (na zapas)": [
  "Nagrzej piekarnik do 180°C (góra-dół). Foremki na muffiny (ok. 6 sztuk) wysmaruj lekko olejem lub użyj silikonowych.",
  "Paprykę umyj, wytnij gniazdo nasienne i pokrój w drobną kostkę ok. 5 mm. 50 g szynki pokrój w kostkę ok. 5 mm. 50 g szpinaku opłucz i posiekaj. 40 g sera żółtego zetrzyj.",
  "W misce roztrzep 4 jajka ze szczyptą soli i szczyptą pieprzu, dodaj warzywa, szynkę i ser i wymieszaj.",
  "Rozlej masę do foremek mniej więcej do ¾ wysokości.",
  "Piecz 20 min na środkowym ruszcie, aż muffiny się zetną i lekko zarumienią, a patyczek wbity w środek wyjdzie suchy.",
  "Odstaw do całkowitego wystudzenia, a potem przełóż do szczelnego pudełka. Rano podgrzej 30 sekund w mikrofali i zjedz z 2 kromkami chleba.",
  "💡 Muffiny wytrzymają w lodówce do 3 dni, a w zamrażarce do 2 miesięcy."
],
"Owsianka z kajmakiem i bananem": [
  "Wsyp 80 g płatków owsianych do garnka i zalej 300 ml mleka. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć. Zmniejsz ogień i gotuj 4–5 min, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając, żeby nie zrobiły się grudki.",
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Przełóż owsiankę do miski, ułóż banana na wierzchu i nałóż 20 g kajmaku.",
  "Jedz od razu, na ciepło, dopóki kajmak się rozpuszcza."
],
"Owsianka matcha z malinami": [
  "Wsyp 70 g płatków owsianych do garnka, zalej 250 ml mleka i podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć. Zmniejsz ogień i gotuj 3–4 min.",
  "W osobnej filiżance rozmieszaj 1 łyżeczkę matchy z 1 łyżką ciepłej (nie wrzącej) wody, aż nie zostaną grudki – najlepiej drobnym sitkiem lub widelcem.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wlej matchę, a potem wsyp 30 g odżywki białkowej, szybko mieszając, aż kolor będzie równomiernie zielony.",
  "100 g malin opłucz i osusz; mrożone rozmroź.",
  "Przełóż owsiankę do miski, dodaj maliny i polej 1 łyżeczką miodu."
],
"Owsianka z duszonym rabarbarem i migdałami": [
  "150 g rabarbaru umyj, odetnij końcówki i zdejmij grube włókna ze skórki, jeśli łodyga jest gruba. Pokrój w kawałki ok. 1,5 cm.",
  "Włóż rabarbar do małego rondelka z 1 łyżką miodu i 1 łyżką wody. Duś pod przykryciem na małym ogniu 5 min, aż zmięknie, ale nie rozpadnie się całkowicie. Zdejmij z ognia.",
  "W tym czasie wsyp 70 g płatków owsianych do garnka, zalej 250 ml mleka i gotuj na średnim ogniu 3–4 min, mieszając, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając. 15 g migdałów grubo posiekaj.",
  "Przełóż owsiankę do miski, wyłóż rabarbar z sokiem i posyp migdałami."
],
"Owsianka piernikowa z gruszką": [
  "Wsyp 70 g płatków owsianych do garnka i zalej 300 ml mleka. Dodaj 1 łyżeczkę przyprawy do piernika.",
  "Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "W tym czasie gruszkę umyj, wytnij gniazdo nasienne i pokrój w kostkę ok. 1 cm. 15 g orzechów włoskich grubo posiekaj.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając.",
  "Przełóż owsiankę do miski, dodaj gruszkę i orzechy. Jedz na ciepło."
],
"Owsianka z masłem migdałowym i figami": [
  "Wsyp 80 g płatków owsianych do garnka i zalej 250 ml mleka. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając, żeby nie zrobiły się grudki.",
  "2 figi umyj, odetnij szypułki i pokrój w ćwiartki.",
  "Przełóż owsiankę do miski, ułóż na niej ćwiartki fig i polej 20 g masła migdałowego. Jedz od razu."
],
"Owsianka z otrębami i jeżynami": [
  "Wsyp do garnka 60 g płatków owsianych i 20 g otrąb, zalej 300 ml mleka. Wymieszaj.",
  "Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć. Zmniejsz ogień i gotuj 5 min, mieszając od czasu do czasu, aż otręby zmiękną, a owsianka zgęstnieje.",
  "125 g jeżyn opłucz delikatnie i osusz; mrożone rozmroź.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając.",
  "Przełóż do miski, dodaj jeżyny i polej 1 łyżeczką miodu."
],
"Owsianka na mleku proteinowym z morelami i pekanami": [
  "Wsyp 80 g płatków owsianych do garnka i zalej 400 ml mleka proteinowego. Mieszaj od czasu do czasu.",
  "Podgrzewaj na średnim ogniu, aż zacznie wrzeć, następnie zmniejsz ogień na mały i gotuj 4 min, mieszając, żeby owsianka nie przywarła do dna. Mleko proteinowe łatwo się przypala, więc pilnuj garnka.",
  "3 morele umyj, przekrój na pół, usuń pestki i pokrój w kostkę ok. 1 cm. 15 g orzechów pekan grubo posiekaj.",
  "Przełóż owsiankę do miski, wyłóż morele i posyp orzechami. Jedz na ciepło."
],
"Owsianka makowa z wiśniami": [
  "Wsyp 70 g płatków owsianych i 15 g maku do garnka, zalej 300 ml mleka. Wymieszaj.",
  "Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 4 min, aż owsianka zgęstnieje.",
  "W tym czasie 120 g mrożonych wiśni podgrzej w rondelku na średnim ogniu 2 min, aż puszczą sok; świeże odpestkuj.",
  "Zdejmij owsiankę z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej oraz dodaj 1 łyżeczkę miodu, szybko mieszając.",
  "Przełóż do miski, wyłóż wiśnie z sokiem i jedz na ciepło."
],
"Owsianka tropikalna na wodzie kokosowej z mango": [
  "Wsyp 70 g płatków owsianych do garnka i zalej 250 ml wody kokosowej. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "W tym czasie pół mango obierz i pokrój miąższ w kostkę ok. 1 cm.",
  "Zdejmij garnek z ognia, odczekaj 1 min i wsyp 30 g odżywki białkowej, szybko mieszając, a następnie wmieszaj 150 g jogurtu greckiego.",
  "Przełóż owsiankę do miski, dodaj mango i posyp 10 g wiórków kokosowych."
],
"Owsianka z agrestem i serkiem proteinowym": [
  "Wsyp 70 g płatków owsianych do garnka i zalej 200 ml mleka. Podgrzewaj na średnim ogniu, mieszając, aż zacznie wrzeć, następnie zmniejsz ogień i gotuj 3–4 min, aż owsianka zgęstnieje.",
  "100 g agrestu umyj i odetnij końcówki. Jeśli jest bardzo kwaśny, przekrój owoce na połówki.",
  "Przełóż owsiankę do miski i wmieszaj 200 g serka proteinowego, aż się połączy.",
  "Na wierzch wyłóż agrest i polej 1 łyżeczką miodu. Jedz od razu."
]
});
Object.assign(KROKI_PELNE, {
"Owsianka z kaki i cynamonem": [
  "Umyj 1 kaki, odetnij szypułkę i pokrój owoc w kostkę ok. 1,5 cm, usuwając duże pestki. Bardzo dojrzałe kaki są miękkie – wtedy łatwiej kroi się je łyżką niż nożem. 15 g orzechów włoskich posiekaj grubo.",
  "Wlej 300 ml mleka do średniego garnka, dodaj 70 g płatków owsianych i ½ łyżeczki cynamonu. Postaw na średnim ogniu i zagotuj, mieszając co chwilę, żeby mleko nie przywarło do dna.",
  "Zmniejsz ogień na mały i gotuj 4–5 min, mieszając, aż płatki zmiękną, a owsianka zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min, żeby się lekko przestudziła.",
  "Wmieszaj 30 g odżywki białkowej energicznie trzepaczką lub łyżką, aż nie zostaną grudki. Jeśli owsianka jest zbyt gęsta, dolej 2–3 łyżki mleka lub wody.",
  "Przełóż owsiankę do miski, na wierzch wyłóż kaki, posyp orzechami i szczyptą cynamonu. Jedz od razu, póki jest ciepła.",
  "💡 Odżywkę wmieszaj dopiero po zdjęciu z ognia – podczas gotowania może się zważyć i zrobić grudki."
],
"Białkowa owsianka z porzeczkami": [
  "Umyj 100 g porzeczek i oberwij je z gałązek widelcem – przesuń zębami widelca po gałązce, a owoce same odpadną. Osusz je na ręczniku papierowym.",
  "Wlej 250 ml mleka do garnka, dodaj 70 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, mieszając, następnie zmniejsz ogień na mały i gotuj 4 min, aż płatki zmiękną.",
  "Wlej 150 g białek jaj do owsianki cienkim strumieniem, cały czas mieszając. Mieszaj na małym ogniu 2 min, aż owsianka zgęstnieje i zrobi się puszysta; białka muszą się całkowicie ściąć i nie mogą być płynne.",
  "Przełóż owsiankę do miski, polej 1 łyżką miodu i ułóż na wierzchu porzeczki. Wymieszaj tuż przed jedzeniem – kwaskowate porzeczki dobrze równoważą słodycz miodu.",
  "💡 Nie wlewaj białek do zbyt mocno wrzącej owsianki i mieszaj bez przerwy, wtedy nie zrobią się z nich grudki ściętego białka."
],
"Owsianka z kolagenem i borówkami": [
  "Wlej 300 ml mleka do garnka, dodaj 70 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, mieszając, potem zmniejsz ogień na mały i gotuj 4–5 min, aż płatki będą miękkie, a owsianka kremowa.",
  "Zdejmij garnek z ognia i odstaw na 1 min. Dopiero teraz wsyp 10 g kolagenu i 20 g odżywki białkowej i mieszaj trzepaczką lub łyżką ok. 30 sekund, aż proszki całkiem się rozpuszczą. Jeśli owsianka jest za gęsta, dolej 2–3 łyżki ciepłego mleka lub wody.",
  "Umyj 125 g borówek i osusz je na ręczniku papierowym. 15 g migdałów posiekaj nożem na grubsze kawałki.",
  "Przełóż owsiankę do miski, wyłóż borówki i posyp migdałami. Jedz od razu, póki jest ciepła.",
  "💡 Kolagen najlepiej rozpuszcza się w ciepłej, a nie wrzącej owsiance – mieszaj go po zdjęciu garnka z ognia."
],
"Owsianka z granatem i pistacjami": [
  "Wlej 300 ml mleka do garnka, dodaj 70 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, mieszając, potem zmniejsz ogień na mały i gotuj 4–5 min, aż płatki zmiękną.",
  "Zdejmij z ognia, wmieszaj 30 g odżywki białkowej i 1 łyżeczkę miodu. Mieszaj, aż nie będzie grudek. Gdy owsianka jest zbyt gęsta, dolej 2–3 łyżki mleka.",
  "Pół granatu przekrój jeszcze raz na pół, odwróć kawałek skórką do góry nad miską i opukuj łyżką – pestki same wypadną. Usuń białe błonki, które wpadły do miski.",
  "15 g pistacji posiekaj nożem na grubo; jeśli są w łupinkach, najpierw je obierz. Przełóż owsiankę do miski, posyp pestkami granatu i pistacjami. Jedz od razu."
],
"Owsianka z karmelizowanym jabłkiem i pekanami": [
  "Jabłko umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm; skórkę możesz zostawić. Rozgrzej suchą patelnię (najlepiej z powłoką nieprzywierającą) na średnim ogniu.",
  "Wrzuć jabłko na patelnię, polej 1 łyżeczką syropu klonowego i smaż 4 min, mieszając co chwilę, aż kostki się zrumienią, a syrop zgęstnieje i oblepi jabłko. Zdejmij patelnię z ognia.",
  "W tym czasie wlej 300 ml mleka do garnka, dodaj 70 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, zmniejsz ogień na mały i gotuj 4–5 min, mieszając, aż owsianka zgęstnieje.",
  "Zdejmij garnek z ognia i wmieszaj 30 g odżywki białkowej, aż nie będzie grudek. 15 g orzechów pekan posiekaj grubo.",
  "Przełóż owsiankę do miski, wyłóż jabłko wraz z syropem z patelni i posyp pekanami. Podawaj ciepłą."
],
"Owsianka z dynią i cynamonem": [
  "Obierz 150 g dyni ze skórki, usuń gniazdo nasienne i zetrzyj miąższ na tarce o grubych oczkach. Jeśli używasz dyni hokkaido, skórki nie trzeba obierać.",
  "Wlej 300 ml mleka do garnka, dodaj startą dynię, 70 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, mieszając.",
  "Zmniejsz ogień na mały i gotuj 6 min, często mieszając, aż dynia zmięknie i się rozpadnie, a owsianka zgęstnieje.",
  "Zdejmij z ognia, dodaj ½ łyżeczki cynamonu i 30 g odżywki białkowej i mieszaj, aż nie będzie grudek. W razie potrzeby dolej odrobinę mleka lub wody.",
  "Przełóż owsiankę do miski, posyp 15 g pestek dyni i szczyptą cynamonu. Jedz od razu.",
  "💡 Pestki dyni zyskają na smaku, jeśli przez 2 min podprażysz je na suchej patelni, aż zaczną strzelać."
],
"Owsianka czekoladowa z chałwą": [
  "Wlej 300 ml mleka do garnka, dodaj 70 g płatków owsianych, 1 łyżeczkę kakao i szczyptę soli. Zagotuj na średnim ogniu, mieszając, żeby kakao się rozpuściło.",
  "Zmniejsz ogień na mały i gotuj 4–5 min, mieszając, aż płatki zmiękną, a owsianka zgęstnieje i będzie jednolicie brązowa.",
  "Zdejmij garnek z ognia, wmieszaj 30 g odżywki białkowej i mieszaj ok. 30 sekund, aż nie będzie grudek.",
  "Obierz banana; połowę pokrój w plasterki grubości ok. 5 mm, a drugą połowę rozgnieć widelcem i wmieszaj do owsianki. 20 g chałwy pokrusz palcami.",
  "Przełóż owsiankę do miski, ułóż plasterki banana i posyp pokruszoną chałwą. Jedz od razu, póki owsianka jest ciepła."
],
"Owsianka z białkiem roślinnym, jabłkiem i masłem orzechowym": [
  "Wlej 300 ml napoju owsianego do garnka, dodaj 80 g płatków owsianych i szczyptę soli. Zagotuj na średnim ogniu, mieszając, potem zmniejsz ogień na mały i gotuj 4–5 min, aż płatki zmiękną.",
  "Zdejmij z ognia i wmieszaj 30 g białka roślinnego, mieszając energicznie przez ok. 30 sekund, aż nie będzie grudek. Gdy owsianka jest za gęsta, dolej 2–3 łyżki napoju owsianego lub wody.",
  "Jabłko umyj, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach razem ze skórką. Połowę startego jabłka wmieszaj do owsianki.",
  "Przełóż owsiankę do miski, na wierzch nałóż resztę jabłka i 15 g masła orzechowego. Masło możesz lekko rozsmarować łyżką w ozdobny wzorek.",
  "💡 Masło orzechowe łatwiej się rozsmarowuje, jeśli wcześniej przez 10 sekund podgrzejesz je w mikrofalówce."
],
"Owsianka nocna z marakują": [
  "Do słoika lub pojemnika wsyp 60 g płatków owsianych, dodaj 20 g odżywki białkowej i 10 g nasion chia. Zamieszaj suche składniki łyżką.",
  "Dodaj 200 g skyru i wlej 150 ml mleka. Mieszaj dokładnie 1 min, aż nie będzie grudek, a masa będzie jednolita; nasiona chia nie powinny zlepiać się w kępki.",
  "Zakryj słoik i odstaw do lodówki na całą noc, minimum na 6 godz., aż płatki wchłoną płyn, a owsianka zgęstnieje.",
  "Rano przekrój marakuję na pół i łyżeczką wydrąż miąższ z pestkami.",
  "Wymieszaj owsiankę (jeśli jest za gęsta, dolej łyżkę mleka), wyłóż miąższ marakui na wierzch i jedz od razu, na zimno.",
  "💡 Owsianka w zamkniętym słoiku wytrzyma w lodówce do 2 dni, ale owoce dodawaj dopiero przed jedzeniem."
],
"Pudding chia z mango i jogurtem kokosowym": [
  "Do słoika lub miski wsyp 30 g nasion chia, dodaj 25 g odżywki białkowej i wlej 200 ml mleka. Mieszaj trzepaczką lub widelcem 1 min, aż proszek się rozpuści.",
  "Odstaw na 10 min, a potem jeszcze raz dokładnie wymieszaj, żeby nasiona nie zlepiły się na dnie. Przykryj i wstaw do lodówki na całą noc, minimum na 6 godz., aż masa zgęstnieje jak budyń.",
  "Rano obierz pół mango, odkrój miąższ od pestki i pokrój go w kostkę ok. 1 cm.",
  "Do szklanki lub słoika wyłóż warstwami pudding chia, 150 g jogurtu kokosowego i mango – zacznij od puddingu i skończ na mango. Jedz od razu, na zimno.",
  "💡 Pudding bez owoców i jogurtu wytrzyma w lodówce do 3 dni, więc możesz go zrobić na zapas."
],
"Skyr z granolą, granatem i pistacjami": [
  "Pół granatu przekrój jeszcze raz na pół, odwróć kawałek skórką do góry nad miską i opukuj łyżką – pestki same wypadną. Usuń białe błonki. 15 g pistacji posiekaj nożem na grubo.",
  "Przełóż 300 g skyru do miski i wyrównaj powierzchnię łyżką.",
  "Wysyp na skyr 50 g granoli, pestki granatu i pistacje, a na koniec polej 1 łyżeczką miodu. Jedz od razu, żeby granola została chrupiąca."
],
"Jogurt grecki z figami, orzechami i miodem": [
  "Do miski włóż 250 g jogurtu greckiego, dodaj 25 g odżywki białkowej i mieszaj energicznie łyżką ok. 1 min, aż masa będzie gładka i bez grudek.",
  "Umyj 3 figi, odetnij twarde szypułki i pokrój owoce na ćwiartki lub w plasterki grubości ok. 5 mm. 20 g orzechów włoskich posiekaj grubo nożem.",
  "Wyłóż figi na jogurt, posyp orzechami i 30 g granoli. Na końcu polej 1 łyżeczką miodu. Jedz od razu.",
  "💡 Jeśli figi są twarde, podsmaż je na suchej patelni 1–2 min – zmiękną i będą słodsze."
],
"Serek proteinowy z amarantusem i truskawkami": [
  "Przełóż 400 g serka proteinowego do dużej miski i rozprowadź łyżką, aż będzie gładki.",
  "Umyj 150 g truskawek, odetnij szypułki i pokrój owoce na połówki lub ćwiartki, zależnie od wielkości. 15 g migdałów posiekaj grubo.",
  "Jeśli amarantus nie jest ekspandowany, praż 30 g amarantusa na suchej, rozgrzanej patelni na średnim ogniu 1–2 min, mieszając, aż zacznie ładnie pachnieć. Ekspandowanego nie trzeba prażyć.",
  "Na serek połóż truskawki, posyp amarantusem i migdałami, na koniec polej 1 łyżeczką miodu. Jedz od razu, żeby amarantus został chrupiący."
],
"Twarogowa miska z rabarbarem i płatkami": [
  "Umyj 150 g rabarbaru, odetnij końce i pokrój w kawałki ok. 1 cm. Jeśli łodygi są grube i włókniste, zdejmij z nich cienką skórkę nożem.",
  "Włóż rabarbar do małego garnka, dodaj 1 łyżkę miodu i 2 łyżki wody. Duś pod przykryciem na małym ogniu 5 min, aż rabarbar zmięknie, ale nie zamieni się całkiem w mus. Odstaw do przestudzenia.",
  "Na suchej patelni na średnim ogniu praż 30 g płatków owsianych 2–3 min, mieszając, aż lekko się zrumienią i zaczną pachnieć.",
  "Przełóż 250 g twarogu do miski, dodaj 150 g jogurtu naturalnego i rozgnieć widelcem, aż masa będzie w miarę gładka.",
  "Na masę twarogową wyłóż rabarbar z sokiem z garnka i posyp uprażonymi płatkami. Jedz od razu.",
  "💡 Duszony rabarbar możesz zrobić z góry – w zamkniętym pojemniku wytrzyma 3 dni w lodówce."
],
"Kefir z otrębami, siemieniem i śliwkami": [
  "Wlej 400 ml kefiru do blendera lub wysokiego naczynia, dodaj 30 g odżywki białkowej i miksuj ok. 30 sekund, aż będzie gładki i bez grudek.",
  "Umyj 3 śliwki, przekrój je na pół, usuń pestki i pokrój miąższ w kostkę ok. 1 cm.",
  "Wlej kefir do miski, dodaj 30 g otrąb, 10 g siemienia lnianego i śliwki. Wymieszaj.",
  "Odstaw na 5 min, żeby otręby i siemię napęczniały, a całość zgęstniała. Jeśli jest za gęsta, dolej 2–3 łyżki kefiru lub wody. Jedz od razu.",
  "💡 Siemię lniane możesz wcześniej rozgnieść w moździerzu lub zmielić – wtedy lepiej łączy się z resztą składników."
],
"Zsiadłe mleko z granolą i jagodami": [
  "Wlej 400 ml zsiadłego mleka do miski, dodaj 20 g odżywki białkowej i mieszaj energicznie trzepaczką lub widelcem ok. 1 min, aż nie będzie grudek.",
  "Umyj 125 g jagód, osusz je na ręczniku papierowym i wsyp do zsiadłego mleka. Wymieszaj lekko, żeby owoce się nie pogniotły.",
  "Na wierzch wysyp 60 g granoli. Jedz od razu, żeby granola nie zmiękła."
],
"Jogurt kokosowy z papają, limonką i izolatem": [
  "Do miski włóż 200 g jogurtu kokosowego, dodaj 30 g izolatu białka i mieszaj energicznie łyżką ok. 1 min, aż masa będzie gładka. Gdy jest bardzo gęsta, dolej 1–2 łyżki wody.",
  "Przekrój 200 g papai wzdłuż, usuń czarne nasiona łyżką, obierz ze skórki i pokrój miąższ w kostkę ok. 1,5 cm.",
  "Limonkę dokładnie umyj, a z połowy wyciśnij sok. Skrop sokiem kostki papai i delikatnie wymieszaj.",
  "Na jogurt wyłóż papaję z sokiem i posyp 40 g granoli. Jedz od razu."
],
"Owsianka nocna z kakao i chałwą": [
  "Do słoika lub pojemnika wsyp 60 g płatków owsianych, 10 g nasion chia i 1 łyżeczkę kakao. Zamieszaj suche składniki łyżką.",
  "Dodaj 200 g skyru i wlej 150 ml mleka. Mieszaj dokładnie 1 min, aż kakao się rozpuści, a masa będzie jednolita i bez grudek.",
  "Zakryj słoik i wstaw do lodówki na całą noc, minimum na 6 godz., aż płatki wchłoną płyn, a owsianka zgęstnieje.",
  "Rano wymieszaj owsiankę (jeśli jest za gęsta, dolej łyżkę mleka) i posyp 20 g pokruszonej chałwy. Jedz od razu, na zimno.",
  "💡 Owsianka bez chałwy wytrzyma w lodówce do 2 dni, więc możesz zrobić kilka słoików naraz."
],
"Pudding chia z matchą i kiwi": [
  "Wsyp 1 łyżeczkę matchy do miski, dodaj 2 łyżki mleka z odmierzonych 250 ml i rozcieraj łyżeczką lub trzepaczką, aż nie będzie grudek. Dolej resztę mleka.",
  "Dodaj 25 g odżywki białkowej i mieszaj, aż się rozpuści. Wsyp 30 g nasion chia i wymieszaj dokładnie.",
  "Odstaw na 10 min, a potem jeszcze raz wymieszaj, żeby nasiona nie zbiły się w grudki. Przykryj i wstaw do lodówki na całą noc, minimum na 6 godz.",
  "Rano obierz 2 kiwi i pokrój je w plasterki lub kostkę ok. 1 cm. Pudding przełóż do szklanki lub miski, wyłóż na wierzch kiwi i jedz od razu, na zimno.",
  "💡 Pudding bez owoców wytrzyma w lodówce do 3 dni."
],
"Jogurt z goji, konopiami i bananem": [
  "Do miski włóż 250 g jogurtu greckiego, dodaj 25 g odżywki białkowej i mieszaj energicznie łyżką ok. 1 min, aż masa będzie gładka i bez grudek.",
  "Obierz banana i pokrój go w plasterki grubości ok. 5 mm.",
  "Wyłóż banana na jogurt, posyp 15 g jagód goji i 15 g nasion konopi. Jedz od razu, żeby banan nie ściemniał.",
  "💡 Jagody goji są dość twarde, więc jeśli wolisz miękkie, zalej je na 5 min gorącą wodą i odcedź."
],
"Serek wiejski z rzodkiewką, rzeżuchą i pumpernikielem": [
  "Umyj 4 rzodkiewki, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 2 mm.",
  "Opłucz garść rzeżuchy zimną wodą, osusz i odetnij łodyżki nożyczkami tuż nad podłożem.",
  "W misce wymieszaj 400 g serka wiejskiego z rzodkiewką i większością rzeżuchy. Dopraw szczyptą soli i ¼ łyżeczki świeżo mielonego pieprzu, spróbuj i w razie potrzeby dopraw jeszcze.",
  "Przełóż serek do miski i posyp resztą rzeżuchy. Podawaj z 2 kromkami pumpernikla.",
  "💡 Rzodkiewka puszcza sok, więc jeśli nie jesz od razu, dodaj ją tuż przed podaniem."
],
"Skyr z pieczonymi figami i orzechami brazylijskimi": [
  "Nagrzej piekarnik do 200°C (góra-dół), ruszt ustaw na środku. Blachę lub małe naczynie żaroodporne wyłóż papierem do pieczenia.",
  "Umyj 3 figi, odetnij szypułki i przekrój owoce na pół. Ułóż je przekrojem do góry na blasze i skrop 1 łyżeczką miodu.",
  "Piecz 10 min, aż figi zmiękną, zaczną się karmelizować, a sok będzie bąbelkował. Wyjmij i lekko przestudź.",
  "W tym czasie przełóż 300 g skyru do miski. 15 g orzechów brazylijskich posiekaj grubo nożem.",
  "Na skyr wysyp 30 g płatków owsianych, połóż ciepłe figi i polej sokiem z blachy. Posyp orzechami i jedz od razu."
],
"Jogurt grecki z musem owocowym i orzechami makadamia": [
  "Do miski włóż 250 g jogurtu greckiego, dodaj 25 g odżywki białkowej i mieszaj energicznie łyżką ok. 1 min, aż masa będzie gładka i bez grudek.",
  "15 g orzechów makadamia posiekaj nożem na grubo.",
  "W wysokiej szklance lub słoiku ułóż warstwami: łyżkę jogurtu, łyżkę musu owocowego i łyżkę płatków owsianych. Powtarzaj, aż wykorzystasz 100 g musu i 30 g płatków, kończąc jogurtem.",
  "Posyp wierzch orzechami makadamia i jedz od razu, żeby płatki nie zmiękły.",
  "💡 Jeśli nie masz gotowego musu, zmiksuj dojrzałą brzoskwinię lub banana z odrobiną wody."
],
"Miska z twarogiem, jeżynami i masłem migdałowym": [
  "Przełóż 250 g twarogu do miski, dodaj 100 g jogurtu naturalnego i 1 łyżeczkę miodu. Rozgnieć widelcem i mieszaj, aż masa będzie w miarę gładka, ale z drobnymi grudkami twarogu.",
  "Umyj 125 g jeżyn i osusz je na ręczniku papierowym. Wyłóż jeżyny na masę twarogową.",
  "Polej wierzch 15 g masła migdałowego. Jeśli masło jest zbyt gęste, podgrzej je 10 sekund w mikrofalówce. Jedz od razu."
],
"Owsianka nocna z jabłkiem i masłem orzechowym": [
  "Jabłko umyj, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach razem ze skórką.",
  "Do słoika lub pojemnika wsyp 60 g płatków owsianych i ½ łyżeczki cynamonu. Dodaj starte jabłko, 200 g skyru i 150 ml mleka.",
  "Mieszaj dokładnie 1 min, aż wszystkie składniki się połączą. Zakryj i wstaw do lodówki na całą noc, minimum na 6 godz., aż płatki wchłoną płyn.",
  "Rano wymieszaj owsiankę; jeśli jest zbyt gęsta, dolej łyżkę mleka. Wyłóż na wierzch 15 g masła orzechowego i posyp szczyptą cynamonu. Jedz na zimno.",
  "💡 Starte jabłko ciemnieje, ale w owsiance to nie szkodzi. Owsianka wytrzyma w lodówce do 2 dni."
],
"Bircher musli z jabłkiem i orzechami laskowymi": [
  "Wieczorem do słoika lub miski wsyp 60 g płatków owsianych i 15 g rodzynek. Dodaj 20 g odżywki białkowej, 200 g jogurtu naturalnego i 100 ml mleka.",
  "Mieszaj dokładnie 1 min, aż odżywka się rozpuści, a masa będzie jednolita. Przykryj i wstaw do lodówki na całą noc, minimum na 6 godz., aż płatki zmiękną.",
  "Rano umyj jabłko, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach razem ze skórką. 15 g orzechów laskowych posiekaj grubo.",
  "Wymieszaj musli ze startym jabłkiem; jeśli jest zbyt gęste, dolej łyżkę mleka. Posyp orzechami i jedz na zimno.",
  "💡 Jabłko dodawaj rano, żeby nie zmiękło i nie puściło za dużo soku."
],
"Jajecznica z kurkami i szczypiorkiem": [
  "Opłucz szybko 150 g kurek pod zimną wodą na sitku (nie moczyć ich), odetnij końcówki nóżek i osusz na ręczniku papierowym. Duże kurki przekrój na pół. Szczypiorek posiekaj drobno.",
  "Rozgrzej na patelni 10 g masła na średnim ogniu. Wrzuć kurki i smaż 5 min, mieszając, aż puszczą wodę, a potem ją odparują i lekko się zrumienią. Dopraw szczyptą soli.",
  "W misce roztrzep 4 jajka widelcem ze szczyptą soli i szczyptą pieprzu, aż żółtka i białka się połączą.",
  "Zmniejsz ogień na średnio-mały, wlej jajka na kurki i smaż 2–3 min, co chwilę zgarniając łopatką od brzegów do środka, aż jajka będą ścięte, ale jeszcze lekko wilgotne.",
  "Zdejmij patelnię z ognia, bo jajecznica dochodzi jeszcze na gorącej patelni. Posyp szczypiorkiem i podawaj od razu z 2 kromkami chleba."
],
"Omlet z oscypkiem i żurawiną": [
  "Zetrzyj 50 g oscypka na tarce o grubych oczkach. W misce roztrzep 4 jajka widelcem ze szczyptą soli (oscypek jest słony) i szczyptą pieprzu, aż żółtka i białka się połączą.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą (ok. 24 cm), dodaj 5 g masła i rozprowadź je po dnie. Gdy się roztopi i przestanie pienić, wlej jajka.",
  "Smaż 2–3 min, od czasu do czasu delikatnie odginając brzegi łopatką i przechylając patelnię, żeby płynne jajko spłynęło pod spód, aż spód się zetnie, a wierzch będzie jeszcze lekko wilgotny.",
  "Posyp połowę omletu startym oscypkiem, złóż drugą połowę na wierzch i smaż jeszcze 1 min, aż ser się roztopi, a jajka będą całkiem ścięte.",
  "Przełóż omlet na talerz, obok ułóż 15 g żurawiny i 2 kromki chleba. Jedz od razu."
],
"Jajka w koszulkach na brioszce z prosciutto": [
  "Do szerokiego garnka nalej ok. 8 cm wody, dodaj 1 łyżeczkę octu i doprowadź do delikatnego wrzenia – woda ma lekko drżeć, ale nie wrzeć burzliwie. Każde z 3 jajek rozbij osobno do małej miseczki lub filiżanki.",
  "Przekrój 2 brioszki na pół i opiecz przekrojem do dołu na suchej patelni lub w tosterze 1–2 min, aż się zarumienią.",
  "Zrób w wodzie łyżką wir, wlej delikatnie jedno jajko na środek i gotuj 3 min, aż białko się zetnie, a żółtko będzie płynne. Wyjmij łyżką cedzakową i odłóż na ręcznik papierowy. Powtórz z pozostałymi 2 jajkami, każde osobno.",
  "Opłucz i osusz garść roszponki. Na dolne połówki brioszek połóż roszponkę i plastry prosciutto (40 g łącznie).",
  "Na wierzch ułóż jajka, dopraw szczyptą soli i pieprzu, przykryj górnymi połówkami brioszek lub podaj otwarte. Jedz od razu, żeby żółtko było płynne.",
  "💡 Jajka w koszulkach wychodzą najlepiej z bardzo świeżych jajek."
],
"Frittata z bobem i kozim serem": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Zagotuj w garnku wodę ze szczyptą soli, wrzuć 150 g bobu i gotuj 5 min, aż zmięknie. Odcedź, przepłucz zimną wodą i zdejmij skórkę z każdego ziarna – bób będzie jasnozielony.",
  "W misce roztrzep 5 jajek ze szczyptą soli i szczyptą pieprzu. Dodaj bób i wymieszaj.",
  "Rozgrzej na średnim ogniu patelnię żaroodporną (ok. 22–24 cm) z 1 łyżeczką oliwy. Wlej masę jajeczną i smaż 2 min, aż brzegi zaczną się ścinać.",
  "Pokrusz 50 g sera koziego na wierzch. Przełóż patelnię do piekarnika i piecz 10 min, aż frittata będzie ścięta i lekko złocista, a po nakłuciu nożem nie wypłynie płynne jajko.",
  "Odstaw na 2 min, potem pokrój na kawałki. Podawaj z 1 kromką chleba.",
  "💡 Frittata dobrze smakuje na zimno – w pojemniku w lodówce wytrzyma 2 dni."
]
});
Object.assign(KROKI_PELNE, {
"Omlet z białek z serem pleśniowym i szpinakiem": [
  "Umyj paprykę, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Opłucz i osusz 50 g szpinaku; duże liście przekrój na pół. 30 g sera pleśniowego pokrusz widelcem.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu. Wrzuć paprykę i smaż 3 min, mieszając, aż lekko zmięknie. Dodaj szpinak i smaż 1 min, aż zwiędnie. Wyłóż warzywa na talerz.",
  "W misce roztrzep 200 g białek jaj i 2 jajka ze szczyptą soli i szczyptą pieprzu, aż masa będzie jednolita.",
  "Wlej masę na tę samą patelnię (jeśli się przykleja, dodaj kilka kropel oleju). Zmniejsz ogień na średnio-mały, wyłóż na wierzch warzywa i ser pleśniowy, przykryj pokrywką i smaż 4 min, aż omlet będzie całkiem ścięty.",
  "Złóż omlet na pół, przełóż na talerz i podawaj od razu z 2 kromkami chleba.",
  "💡 Ser pleśniowy jest słony, dlatego omlet solimy tylko szczyptą."
],
"Śniadanie angielskie z fasolką i parówkami": [
  "Ponacinaj z wierzchu 2 parówki w kilku miejscach. Oczyść 100 g pieczarek wilgotnym ręcznikiem papierowym i pokrój na połówki lub ćwiartki. Pomidor przekrój na pół.",
  "Rozgrzej patelnię na średnim ogniu (najlepiej z powłoką nieprzywierającą, bez tłuszczu lub z kilkoma kroplami oleju). Smaż parówki 5–6 min, obracając, aż się zrumienią ze wszystkich stron; wyłóż na talerz.",
  "Na tej samej patelni smaż pieczarki 4–5 min, aż się zrumienią i odparują wodę; dopraw szczyptą soli. Odsuń je na bok, połóż pomidor przekrojem do dołu i smaż 3 min, aż lekko się zrumieni.",
  "W małym garnku podgrzej 100 g fasolki w sosie pomidorowym na małym ogniu 3–4 min, mieszając. W tym czasie włóż 2 tosty do tostera.",
  "Na osobnej patelni z kilkoma kroplami oleju usmaż 3 jajka sadzone na średnim ogniu 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne. Dopraw szczyptą soli i pieprzu.",
  "Na talerzu ułóż jajka, parówki, pieczarki, pomidora i fasolkę. Podawaj od razu z tostami."
],
"Jajecznica z łososiem wędzonym na pumperniklu": [
  "Opłucz i osusz rzeżuchę, obetnij łodyżki nożyczkami. Pokrój 50 g łososia w paski szerokości ok. 1 cm. 4 jajka roztrzep widelcem ze szczyptą pieprzu; soli dodaj bardzo mało, bo łosoś jest słony.",
  "Rozgrzej na małym–średnim ogniu patelnię z powłoką nieprzywierającą, dodaj 5 g masła. Gdy się roztopi, wlej jajka.",
  "Smaż 2–3 min, mieszając łopatką powoli od brzegów do środka, aż jajka utworzą duże, kremowe płatki i będą ścięte, ale wilgotne. Na 30 sekund przed zdjęciem z ognia wmieszaj łososia, żeby się tylko ogrzał.",
  "Ułóż 2 kromki pumpernikla na talerzu, nałóż jajecznicę i posyp rzeżuchą. Jedz od razu."
],
"Huevos rancheros z salsą i fasolą": [
  "Odsącz 100 g fasoli z zalewy i przełóż do małego garnka. Rozgnieć tłuczkiem lub widelcem na grubą pastę, dodaj szczyptę soli i 1–2 łyżki wody. Podgrzewaj na małym ogniu 3 min, mieszając, aż będzie gorąca i gęsta.",
  "Rozgrzej suchą patelnię na średnim ogniu i podgrzej 2 tortille po 30–40 sekund z każdej strony, aż będą ciepłe i lekko zarumienione. Zawiń je w ściereczkę, żeby nie wystygły.",
  "Obierz pół awokado i pokrój w plasterki. 20 g cheddara zetrzyj na tarce o grubych oczkach.",
  "Na patelni z kilkoma kroplami oleju usmaż 3 jajka sadzone na średnim ogniu 2–3 min, aż białka się zetną, a żółtka pozostaną płynne. Dopraw szczyptą soli i pieprzu.",
  "Posmaruj tortille ciepłą fasolą, połóż jajka, polej 80 g salsy, dodaj awokado i posyp cheddarem. Jedz od razu."
],
"Omlet z kimchi i ryżem": [
  "Jeśli nie masz gotowego ryżu, wypłucz 20 g suchego ryżu (daje ok. 60 g ugotowanego) i gotuj w 60 ml osolonej wody pod przykryciem na małym ogniu 12 min. Jeśli masz ryż z poprzedniego dnia, rozbij go widelcem.",
  "Odcedź lekko 100 g kimchi z nadmiaru zalewy i posiekaj grubo. Szczypiorek posiekaj drobno. 4 jajka roztrzep widelcem z odrobiną pieprzu.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą z 1 łyżeczką oleju. Wrzuć kimchi i ryż i smaż 2 min, mieszając, aż się ogrzeją. Rozłóż równo po dnie patelni.",
  "Zalej wszystko roztrzepanymi jajkami, zmniejsz ogień na mały, przykryj pokrywką i smaż 4–5 min, aż jajka będą całkowicie ścięte, a spód lekko się zarumieni.",
  "Złóż omlet na pół lub zsuń na talerz w całości, posyp 5 g sezamu i szczypiorkiem. Jedz od razu."
],
"Jajka faszerowane twarogiem i rzeżuchą": [
  "Włóż 4 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Obierz jajka i przekrój każde wzdłuż na pół. Wyjmij żółtka łyżeczką i włóż do miski, a połówki białek ułóż na talerzu.",
  "Opłucz i osusz rzeżuchę, posiekaj ją drobno, odkładając kilka listków do ozdoby.",
  "Do żółtek dodaj 100 g twarogu, 1 łyżkę jogurtu, rzeżuchę, szczyptę soli i ¼ łyżeczki pieprzu. Rozgnieć widelcem na gładką masę, spróbuj i w razie potrzeby dopraw.",
  "Nałóż masę łyżeczką do połówek białek i udekoruj resztą rzeżuchy. Podawaj z 2 kromkami chleba.",
  "💡 Gotowe jajka wytrzymają w lodówce do 24 godz. pod folią spożywczą."
],
"Tortilla hiszpańska z papryką pieczoną": [
  "Obierz 250 g ziemniaków i pokrój w bardzo cienkie plasterki grubości ok. 2–3 mm. Cebulę obierz i pokrój w cienkie piórka. 80 g papryki pieczonej odsącz i pokrój w paski.",
  "Rozgrzej 1 łyżkę oliwy na patelni z powłoką nieprzywierającą (ok. 22–24 cm) na średnim ogniu. Wrzuć ziemniaki z cebulą, dopraw szczyptą soli i smaż 12–14 min, mieszając co kilka minut, aż ziemniaki będą miękkie, a cebula się zeszkli.",
  "W misce roztrzep 4 jajka ze szczyptą soli i pieprzu. Dodaj ciepłe ziemniaki, cebulę i paprykę i wymieszaj. Odstaw na 2 min, żeby jajko lekko okryło ziemniaki.",
  "Wlej masę z powrotem na patelnię, wyrównaj, zmniejsz ogień na mały, przykryj i smaż 8 min, aż spód się zetnie, a wierzch będzie jeszcze lekko wilgotny.",
  "Przykryj patelnię talerzem, odwróć jednym szybkim ruchem i zsuń tortillę z powrotem na patelnię. Smaż jeszcze 3–4 min, aż drugi bok się zarumieni, a środek będzie całkiem ścięty.",
  "Zsuń na talerz, odstaw na 3 min i pokrój na kawałki. Można jeść na ciepło lub na zimno."
],
"Kanapki z pastą jajeczną i rzodkiewką": [
  "Włóż 4 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min, aż ostygną.",
  "Obierz jajka i posiekaj drobno nożem lub rozgnieć widelcem w misce. Szczypiorek posiekaj drobno.",
  "Dodaj do jajek 1 łyżkę majonezu i 2 łyżki jogurtu, szczypiorek, szczyptę soli i ¼ łyżeczki pieprzu. Wymieszaj, spróbuj i w razie potrzeby dopraw.",
  "Umyj 4 rzodkiewki, odetnij końce i pokrój w cienkie plasterki. Posmaruj 3 kromki chleba grubo pastą jajeczną i ułóż na wierzchu rzodkiewki. Podawaj od razu.",
  "💡 Pasta jajeczna wytrzyma w szczelnym pojemniku w lodówce 2 dni, ale rzodkiewkę dodawaj dopiero na kanapce."
],
"Omlet caprese z burratą": [
  "Umyj pomidor i pokrój w plasterki grubości ok. 5 mm. Wyjmij 60 g burraty z zalewy i osusz na ręczniku papierowym. Opłucz i osusz bazylię.",
  "4 jajka roztrzep widelcem ze szczyptą soli i szczyptą pieprzu, aż żółtka i białka się połączą.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu. Wlej jajka i smaż 2–3 min, odginając brzegi łopatką i przechylając patelnię, aż spód się zetnie, a wierzch będzie jeszcze lekko wilgotny.",
  "Na połowie omletu ułóż plastry pomidora, rozerwij na wierzch burratę i posyp listkami bazylii. Złóż drugą połowę omletu i smaż jeszcze 30 sekund; burrata ma pozostać kremowa, więc nie smaż dłużej.",
  "Przełóż omlet na talerz i podawaj od razu z 2 kromkami chleba."
],
"Jajecznica na boczku z ogórkiem kiszonym": [
  "Pokrój 40 g boczku w kostkę ok. 1 cm, a cebulę obierz i pokrój w kostkę ok. 5 mm. 2 ogórki kiszone przekrój wzdłuż na ćwiartki.",
  "Wrzuć boczek na zimną patelnię, postaw na średnim ogniu i smaż 3 min, mieszając, aż wytopi się tłuszcz, a boczek będzie rumiany.",
  "Dodaj cebulę i smaż 2 min, aż się zeszkli. W misce roztrzep 4 jajka ze szczyptą pieprzu; soli dodaj bardzo mało, bo boczek jest słony.",
  "Wlej jajka na patelnię, zmniejsz ogień na średnio-mały i mieszaj łopatką 2 min, aż jajka się zetną, ale będą nadal wilgotne. Zdejmij z ognia.",
  "Przełóż jajecznicę na talerz, dołóż ogórki kiszone i podawaj od razu z 2 kromkami chleba."
],
"Placuszki cukiniowe z fetą i jogurtem czosnkowym": [
  "Umyj cukinię, odetnij końce i zetrzyj na tarce o grubych oczkach. Posól szczyptą soli, odstaw na 5 min, a następnie mocno odciśnij nadmiar soku w ręczniku papierowym lub ściereczce.",
  "W misce wymieszaj cukinię z 3 jajkami, 40 g mąki, szczyptą pieprzu i 50 g pokruszonej fety. Masa ma być gęsta i lekko klejąca.",
  "Obierz ząbek czosnku i przeciśnij przez praskę. Wymieszaj z 150 g jogurtu naturalnego i szczyptą soli.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na średnim ogniu. Nakładaj masę łyżką, formując placki o średnicy ok. 7 cm.",
  "Smaż po 2–3 min z każdej strony, aż się zarumienią i będą ścięte w środku. Wyjmij na ręcznik papierowy i podawaj na ciepło z jogurtem czosnkowym.",
  "💡 Dobrze odciśnięta cukinia to klucz – inaczej placki będą się rozpadać."
],
"Muffiny jajeczne z brokułem i cheddarem": [
  "Rozgrzej piekarnik do 180°C (góra-dół), ruszt ustaw na środku. Foremki do muffinek (4–5 sztuk) wysmaruj odrobiną oleju lub wyłóż papilotkami.",
  "Podziel 100 g brokułu na różyczki i pokrój bardzo drobno, na kawałki ok. 5 mm. 50 g szynki pokrój w kostkę ok. 5 mm. 40 g cheddara zetrzyj na tarce.",
  "W misce roztrzep 5 jajek ze szczyptą soli i szczyptą pieprzu. Dodaj brokuł, szynkę i 30 g sera i wymieszaj.",
  "Rozlej masę do foremek, napełniając je do ok. ¾ wysokości, i posyp resztą sera.",
  "Piecz 18 min, aż muffiny urosną, będą złociste i ścięte. Środek nie powinien się uginać, a patyczek wbity w środek ma wyjść suchy.",
  "Odstaw na 3 min, a potem wyjmij z foremek. Podawaj z 1 kromką chleba.",
  "💡 Muffiny jajeczne wytrzymają w lodówce 3 dni; odgrzewaj 30–40 sekund w mikrofalówce."
],
"Jajka w sosie chrzanowym": [
  "Włóż 4 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "W tym czasie wymieszaj w miseczce 1 łyżkę majonezu, 2 łyżki jogurtu i 1 łyżeczkę chrzanu. Dopraw szczyptą soli i pieprzu, spróbuj; jeśli sos jest zbyt łagodny, dodaj odrobinę chrzanu.",
  "Opłucz i osusz rzeżuchę, obetnij łodyżki nożyczkami. Obierz jajka, przekrój wzdłuż na połówki i ułóż je przekrojem do góry na talerzu.",
  "Polej jajka sosem chrzanowym, posyp rzeżuchą i podawaj z 2 kromkami chleba."
],
"Słodki omlet z białek z twarogiem i dżemem": [
  "W misce ubij trzepaczką 200 g białek jaj z 2 jajkami, aż masa będzie jednolita i lekko spieniona. Wsyp 30 g mąki przez sitko i wymieszaj, aż nie będzie grudek.",
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą (ok. 24 cm) i dodaj 1 łyżeczkę masła. Gdy się roztopi, wlej ciasto.",
  "Zmniejsz ogień na mały, przykryj pokrywką i smaż 4–5 min, aż spód się zrumieni, a wierzch będzie ścięty i nie będzie płynnej masy.",
  "W tym czasie rozgnieć 100 g twarogu widelcem na gładko. Wyłóż twaróg na połowę omletu, a na to 1 łyżkę dżemu.",
  "Złóż omlet na pół i smaż jeszcze 1 min, aż nadzienie się ogrzeje. Przełóż na talerz i podawaj od razu."
],
"Jajka na miękko ze szparagami i grzankami": [
  "Opłucz 150 g szparagów i odłam zdrewniałe końcówki (zginaj łodygę, aż pęknie w naturalnym miejscu). Jeśli szparagi są grube, obierz dolną część obieraczką.",
  "Zagotuj w garnku osoloną wodę. Wrzuć szparagi i gotuj 4 min, aż będą miękkie, ale nadal jędrne i jasnozielone. Wyjmij szczypcami i osusz na ręczniku.",
  "Do wrzącej wody delikatnie włóż łyżką 3 jajka i gotuj dokładnie 6 min na średnim ogniu, żeby białko było ścięte, a żółtko płynne. Wyjmij i zalej zimną wodą na 30 sekund, a potem ostrożnie odetnij wierzchy skorupek.",
  "W tym czasie opiecz 2 kromki chleba w tosterze lub na suchej patelni, posmaruj 10 g masła i pokrój w paski szerokości ok. 2 cm. 20 g parmezanu zetrzyj na drobnej tarce.",
  "Szparagi ułóż na talerzu, posyp parmezanem i szczyptą pieprzu. Jajka postaw w kieliszkach na jajka (lub w małych miseczkach) i podawaj od razu – maczaj szparagi i grzanki w płynnych żółtkach."
],
"Kanapki z jajkiem, prosciutto i rukolą": [
  "Rozgrzej na średnim ogniu patelnię z powłoką nieprzywierającą. Rozbij 2 jajka i smaż 2–3 min, aż białka się zetną, a żółtka pozostaną płynne. Dopraw szczyptą soli i pieprzu.",
  "W tym czasie pokrój pomidor w plasterki grubości ok. 5 mm, a rukolę opłucz i osusz. Posmaruj 3 kromki chleba 1 łyżeczką masła i, jeśli chcesz, opiecz je na suchej patelni lub w tosterze.",
  "Na kromkach ułóż rukolę, 40 g prosciutto i plastry pomidora, dopraw szczyptą soli i pieprzu.",
  "Na wierzchu połóż jajka sadzone (przekrój je na pół, jeśli trzeba, żeby się zmieściły) i podawaj od razu."
],
"Bajgiel z jajkiem, cheddarem i boczkiem": [
  "Pokrój 30 g boczku w paski szerokości ok. 1 cm. Wrzuć na zimną patelnię i smaż na średnim ogniu 4–5 min, obracając, aż będzie rumiany i chrupiący. Wyjmij na ręcznik papierowy, zostawiając tłuszcz na patelni.",
  "Na tym samym tłuszczu rozbij 3 jajka i smaż 2–3 min, aż białka się zetną. Jeśli wolisz twarde żółtka, przewróć jajka na drugą stronę i smaż jeszcze 1 min. Dopraw pieprzem.",
  "Przekrój bajgla w poprzek na pół i opiecz przekrojem do dołu na suchej patelni lub w tosterze 1–2 min, aż się zarumieni. Pomidor pokrój w plasterki.",
  "Na dolną połówkę bajgla połóż jajka i 20 g cheddara w plasterkach lub startego, żeby lekko się roztopił od ciepła jajek. Dodaj boczek i pomidora.",
  "Przykryj górną połówką bajgla i lekko dociśnij. Jedz od razu."
],
"Szakszuka z kiełbasą i papryką pieczoną": [
  "Obierz cebulę i pokrój w kostkę ok. 5 mm. Pokrój 60 g kiełbasy w plasterki grubości ok. 3 mm. 100 g papryki pieczonej odsącz i pokrój w paski szerokości ok. 1 cm.",
  "Rozgrzej głęboką patelnię z powłoką nieprzywierającą na średnim ogniu. Wrzuć kiełbasę i smaż 3 min, aż odda tłuszcz i lekko się zrumieni. Dodaj cebulę i smaż 3 min, aż się zeszkli.",
  "Dodaj 400 g pomidorów z puszki, rozgniatając je łyżką, i paprykę. Dopraw szczyptą soli, ¼ łyżeczki pieprzu i ½ łyżeczki słodkiej papryki. Gotuj 8 min, mieszając, aż sos zgęstnieje.",
  "Spróbuj sosu i w razie potrzeby dopraw. Zrób w nim łyżką 4 wgłębienia i wbij do każdego po jednym jajku (4 jajka).",
  "Zmniejsz ogień na mały, przykryj pokrywką i duś 5 min, aż białka się zetną, a żółtka będą jeszcze lekko płynne (jeśli wolisz twarde, dodaj 2 min).",
  "Podawaj prosto z patelni, z 2 kromkami chleba do maczania."
],
"Menemen – turecka jajecznica z fetą": [
  "Umyj paprykę, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Chili przekrój, usuń nasiona (jeśli nie lubisz ostrego) i posiekaj drobno. 2 pomidory pokrój w kostkę ok. 1 cm.",
  "Rozgrzej 1 łyżkę oliwy na patelni na średnim ogniu. Wrzuć paprykę i chili i smaż 3 min, mieszając, aż papryka lekko zmięknie.",
  "Dodaj pomidory, szczyptę soli i ¼ łyżeczki pieprzu. Duś pod przykryciem 5 min, aż pomidory się rozpadną, a sos zgęstnieje.",
  "Zmniejsz ogień na mały. Wbij 4 jajka bezpośrednio do sosu i mieszaj delikatnie łopatką 2–3 min, aż się ściną, ale będą kremowe.",
  "Zdejmij z ognia, pokrusz na wierzch 40 g fety i podawaj prosto z patelni z bułką do maczania."
],
"Jajka w koszulkach na jogurcie z masłem paprykowym": [
  "Obierz ząbek czosnku i przeciśnij przez praskę. Wymieszaj z 200 g jogurtu greckiego i szczyptą soli. Rozsmaruj jogurt na talerzu, robiąc w nim lekkie zagłębienie. Jogurt powinien być chłodny lub o temperaturze pokojowej.",
  "Do szerokiego garnka nalej ok. 8 cm wody, dodaj szczyptę soli i doprowadź do delikatnego wrzenia, takiego, żeby woda lekko drżała. Każde z 3 jajek rozbij osobno do małej miseczki.",
  "Zrób w wodzie łyżką wir i wlej delikatnie jedno jajko na środek. Gotuj 3 min, aż białko się zetnie, a żółtko pozostanie płynne. Wyjmij łyżką cedzakową na ręcznik papierowy. Powtórz z pozostałymi jajkami.",
  "W małym rondelku roztop 10 g masła na małym ogniu, dodaj 1 łyżeczkę słodkiej papryki i podgrzewaj 20–30 sekund, mieszając, aż masło zrobi się czerwone i pachnące. Uważaj, żeby papryka się nie przypaliła.",
  "Ułóż jajka na jogurcie, polej masłem paprykowym i posyp szczyptą pieprzu. Podawaj od razu z 2 kromkami chleba do maczania."
],
"Jajecznica z tofu i warzywami": [
  "Umyj paprykę, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Opłucz i osusz 50 g szpinaku. Odsącz 200 g tofu, osusz ręcznikiem papierowym i rozkrusz widelcem na małe kawałki.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Wrzuć paprykę i smaż 3 min, mieszając, aż lekko zmięknie.",
  "Dodaj tofu, 1 łyżeczkę kurkumy, szczyptę soli i ¼ łyżeczki pieprzu. Smaż 3 min, mieszając, aż tofu równomiernie zabarwi się na żółto.",
  "Dodaj szpinak i smaż jeszcze 2 min, aż zwiędnie, a nadmiar wody odparuje. Spróbuj i w razie potrzeby dopraw.",
  "Przełóż na talerz, posyp 20 g pestek dyni i podawaj z 2 kromkami chleba."
],
"Omlet z pieczarkami i serem pleśniowym": [
  "Oczyść 150 g pieczarek wilgotnym ręcznikiem papierowym i pokrój w plasterki grubości ok. 3 mm. 30 g sera pleśniowego pokrusz widelcem.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu. Wrzuć pieczarki i smaż 5–6 min, mieszając, aż puszczą wodę, odparują ją i się zrumienią. Dopraw szczyptą soli i pieprzu. Wyłóż na talerz.",
  "4 jajka roztrzep ze szczyptą soli i pieprzu. Na tę samą patelnię (dodaj kilka kropel oleju, jeśli jest sucha) wlej jajka i smaż 2–3 min, przechylając patelnię i odginając brzegi, aż spód się zetnie, a wierzch będzie lekko wilgotny.",
  "Na połowie omletu ułóż pieczarki i ser, złóż drugą połowę i smaż jeszcze 1 min, aż ser zacznie się topić. Przełóż na talerz i podawaj od razu z 2 kromkami chleba."
],
"Jajka zapiekane z fasolką i cheddarem": [
  "Rozgrzej piekarnik do 200°C (góra-dół), ruszt ustaw na środku. 30 g cheddara zetrzyj na tarce o grubych oczkach.",
  "Wyłóż 200 g fasolki w sosie pomidorowym do żaroodpornej miseczki lub małej formy i wyrównaj. Zrób łyżką 3 wgłębienia.",
  "Wbij do wgłębień 3 jajka, dopraw szczyptą soli i pieprzu. Posyp wierzch cheddarem.",
  "Piecz 12 min, aż białka się zetną, a żółtka pozostaną lekko płynne (jeśli wolisz twarde, piecz jeszcze 3 min).",
  "Ostrożnie wyjmij naczynie, odstaw na 2 min i podawaj z 2 kromkami chleba do maczania."
],
"Kanapki z jajkiem i chrzanem na chlebie żytnim": [
  "Włóż 3 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "W miseczce wymieszaj 1 łyżkę jogurtu z 1 łyżeczką chrzanu, szczyptą soli i szczyptą pieprzu. Szczypiorek posiekaj drobno.",
  "Obierz jajka i pokrój je w plastry grubości ok. 5 mm.",
  "Posmaruj 3 kromki chleba żytniego sosem chrzanowym, połóż 60 g szynki, a na to plastry jajek. Posyp szczypiorkiem i szczyptą soli, podawaj od razu."
],
"Jajka sadzone z kurkami i podsmażanymi ziemniakami": [
  "Użyj 200 g ziemniaków ugotowanych wcześniej (np. z poprzedniego dnia) albo obierz surowe, pokrój w kostkę ok. 1,5 cm i gotuj w osolonej wodzie 8 min, aż będą prawie miękkie, po czym odcedź. Cebulę obierz i pokrój w kostkę ok. 5 mm.",
  "Opłucz szybko 120 g kurek pod zimną wodą, osusz ręcznikiem papierowym, a duże przekrój na pół.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na średnio-dużym ogniu. Wrzuć ziemniaki i smaż 5–6 min, mieszając co minutę, aż się zrumienią.",
  "Dodaj cebulę i kurki, dopraw szczyptą soli i pieprzu. Smaż jeszcze 5 min, aż kurki zmiękną i odparują wodę, a cebula będzie złocista.",
  "Zrób w ziemniakach 3 miejsca na jajka, wbij je i przykryj patelnię pokrywką. Smaż 3 min na małym ogniu, aż białka się zetną, a żółtka pozostaną płynne. Podawaj od razu, prosto z patelni."
],
"Pita z jajecznicą, fetą i oliwkami": [
  "Pokrój pomidor w kostkę ok. 1 cm. Pokrój 30 g oliwek w plasterki, a 40 g fety pokrusz widelcem. 3 jajka roztrzep ze szczyptą pieprzu; soli dodaj bardzo mało, bo feta i oliwki są słone.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni z powłoką nieprzywierającą na średnim ogniu. Wlej jajka i smaż 2 min, mieszając łopatką od brzegów do środka, aż się zetną, ale będą wilgotne. Pod koniec dodaj fetę, wymieszaj i zdejmij patelnię z ognia.",
  "Podgrzej pitę w tosterze lub na suchej patelni po 30 sekund z każdej strony, a potem przekrój wzdłuż, żeby powstała kieszonka.",
  "Włóż do pity jajecznicę, oliwki i pomidora. Podawaj od razu, póki jajecznica jest ciepła."
],
"Pasta z tuńczyka z kaparami na pumperniklu": [
  "Włóż 1 jajko do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajko zimną wodą na 3 min.",
  "Odsącz dokładnie tuńczyka z puszki i włóż go do miski. Rozgnieć widelcem na gładką masę.",
  "Odsącz 1 łyżkę kaparów i posiekaj drobno nożem. Obierz jajko i rozgnieć lub posiekaj drobno.",
  "Do tuńczyka dodaj 2 łyżki jogurtu, kapary i jajko. Dopraw szczyptą pieprzu, wymieszaj i spróbuj; soli dodaj niewiele, bo kapary są słone.",
  "Posmaruj pastą 3 kromki pumpernikla. Podawaj od razu z ogórkiem kiszonym pokrojonym w plasterki lub wzdłuż.",
  "💡 Pasta wytrzyma w szczelnym pojemniku w lodówce do 2 dni."
],
"Gzik z rzodkiewką na chlebie żytnim": [
  "Obierz cebulę i posiekaj bardzo drobno w kostkę ok. 3 mm; jeśli jest bardzo ostra, zalej ją na 1 min wrzątkiem i odcedź. Umyj 4 rzodkiewki i pokrój w cienkie plasterki albo zetrzyj na tarce o grubych oczkach. Szczypiorek posiekaj.",
  "Przełóż 250 g twarogu do miski, dodaj 100 g jogurtu naturalnego i rozgnieć widelcem, aż masa będzie kremowa, ale z drobnymi grudkami.",
  "Dodaj cebulę, rzodkiewki i większość szczypiorku. Dopraw szczyptą soli i ¼ łyżeczki pieprzu, wymieszaj, spróbuj i w razie potrzeby dopraw.",
  "Posmaruj grubo 3 kromki chleba żytniego gzikiem, posyp resztą szczypiorku i podawaj od razu.",
  "💡 Gzik smakuje najlepiej po 30 min w lodówce, gdy smaki się przegryzą. W pojemniku wytrzyma 2 dni."
],
"Kanapki z kozim serem, figą i szynką": [
  "Umyj 2 figi, odetnij szypułki i pokrój owoce w cienkie plasterki grubości ok. 3 mm. 15 g orzechów włoskich posiekaj grubo.",
  "Posmaruj 3 kromki chleba 60 g sera koziego, rozprowadzając warstwę równo do brzegów. Na serze ułóż 80 g szynki, a na to plasterki fig.",
  "Polej kanapki 1 łyżeczką miodu, posyp orzechami i szczyptą pieprzu. Podawaj od razu."
],
"Tosty z cheddarem i szynką": [
  "Rozłóż 4 kromki chleba tostowego. Na 2 kromkach ułóż 80 g szynki, a na to 60 g cheddara w plasterkach lub startego. Przykryj pozostałymi kromkami i lekko dociśnij.",
  "Posmaruj zewnętrzne strony kanapek 10 g masła, rozprowadzając cienko na całej powierzchni.",
  "Rozgrzej patelnię na średnim ogniu. Połóż kanapki i przyciśnij je spodem drugiej patelni lub talerzem. Smaż 3 min, aż spód będzie złocisty.",
  "Odwróć kanapki łopatką i smaż drugą stronę 3 min, aż ser się roztopi, a chleb zarumieni.",
  "Przekrój kanapki po przekątnej i podawaj od razu, gdy ser jest ciągnący.",
  "💡 Na mniejszym ogniu ser roztopi się lepiej, zanim chleb zbytnio się zrumieni."
]
});
Object.assign(KROKI_PELNE, {
"Bułka z hummusem i pieczoną papryką": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "W tym czasie odsącz 80 g papryki pieczonej ze słoika na ręczniku papierowym i pokrój w paski szerokości ok. 1 cm. Opłucz i osusz rukolę.",
  "Obierz jajka i pokrój w plastry grubości ok. 5 mm. Przekrój 2 bułki wzdłuż, ale nie do końca, i posmaruj obie strony 80 g hummusu.",
  "Na dolnej części bułek ułóż paprykę, plastry jajka i rukolę. Dopraw szczyptą soli i pieprzu, przykryj górą bułki i podawaj od razu."
],
"Pumpernikiel z twarogiem, łososiem i chrzanem": [
  "Przełóż 150 g twarogu do miski, dodaj 1 łyżeczkę chrzanu i rozgnieć widelcem na w miarę gładką masę. Dopraw szczyptą pieprzu i spróbuj; jeśli chcesz ostrzej, dodaj więcej chrzanu.",
  "Opłucz i osusz rzeżuchę, obetnij łodyżki nożyczkami. Rozsmaruj masę twarogową grubo na 2 kromkach pumpernikla.",
  "Na wierzchu ułóż 60 g łososia wędzonego, posyp rzeżuchą i szczyptą pieprzu. Podawaj od razu."
],
"Bruschetta z burratą, pomidorami i prosciutto": [
  "Rozgrzej piekarnik do 220°C (góra-dół, grill) lub rozgrzej suchą patelnię grillową. Pokrój 100 g bagietki w kromki grubości ok. 1,5 cm.",
  "Opiecz kromki 1–2 min z każdej strony, aż będą złociste i chrupiące na brzegach.",
  "Pokrój 2 pomidory w kostkę ok. 1 cm, wrzuć do miski, dodaj 1 łyżeczkę oliwy, kilka listków posiekanej bazylii, szczyptę soli i szczyptę pieprzu. Wymieszaj i odstaw na 2 min.",
  "Nałóż pomidory na kromki, na wierzchu rozerwij palcami 60 g burraty, dodaj 40 g prosciutto podartego na paski i listki bazylii. Podawaj od razu, żeby pieczywo pozostało chrupiące."
],
"Kanapki z jajkiem, awokado i kiełkami": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Wydrąż łyżką miąższ z połowy awokado do miseczki i rozgnieć widelcem ze szczyptą soli i pieprzu. Drugą połowę, jeśli została, przechowaj ze skórką i pestką.",
  "Obierz jajka i pokrój w plastry grubości ok. 5 mm. Opłucz i osusz kiełki.",
  "Posmaruj 3 kromki chleba pastą z awokado, ułóż 50 g szynki, plastry jajek i kiełki. Posyp szczyptą soli i podawaj od razu."
],
"Brioszka w jajku z serkiem i jagodami": [
  "Pokrój brioszkę w kromki grubości ok. 2 cm. Umyj 100 g jagód i osusz je.",
  "W szerokim, płaskim naczyniu roztrzep 2 jajka ze 100 ml mleka i szczyptą soli, aż masa będzie jednolita.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na średnim ogniu. Zanurz kromki po 15 sekund z każdej strony w masie jajecznej, żeby nasiąkły, ale się nie rozpadły.",
  "Połóż kromki na patelni i smaż po 2–3 min z każdej strony, aż będą złociste, a jajko całkiem ścięte.",
  "Podawaj ciepłe z 150 g serka homogenizowanego i jagodami.",
  "💡 Najlepsza jest brioszka lekko czerstwa – mocniej nasiąka masą i się nie rozpada."
],
"Bajgiel z twarogiem, szczypiorkiem i jajkiem": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Posiekaj szczypiorek drobno. Przełóż 150 g twarogu do miski, dodaj 1 łyżkę jogurtu, szczypiorek, szczyptę soli i szczyptę pieprzu i rozgnieć widelcem na kremową masę.",
  "Przekrój bajgla w poprzek i opiecz przekrojem do dołu na suchej patelni lub w tosterze 1–2 min. Pomidor pokrój w plasterki grubości ok. 5 mm, a jajka obierz i pokrój w plastry.",
  "Posmaruj obie połówki bajgla masą twarogową. Na dolnej ułóż pomidor i plastry jajka, posyp szczyptą soli i przykryj górną połówką."
],
"Kanapki z hummusem, jajkiem i ajvarem": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Obierz jajka i pokrój w plastry grubości ok. 5 mm. Opłucz i osusz rukolę.",
  "Posmaruj 3 kromki chleba 60 g hummusu. Na każdej połóż kleks ajvaru (razem 30 g).",
  "Ułóż plastry jajka i rukolę, dopraw szczyptą soli i pieprzu. Podawaj od razu."
],
"Grzanki z fasolką i jajkiem sadzonym": [
  "Wlej 200 g fasolki w sosie pomidorowym do małego garnka i podgrzewaj na małym ogniu 4 min, mieszając, aż będzie gorąca. 20 g cheddara zetrzyj na tarce.",
  "Włóż 3 tosty do tostera lub opiecz je na suchej patelni po 1–2 min z każdej strony, aż będą złociste.",
  "Rozgrzej patelnię na średnim ogniu z kilkoma kroplami oleju. Rozbij 2 jajka i smaż 2–3 min, aż białka się zetną, a żółtka będą płynne. Dopraw szczyptą soli i pieprzu.",
  "Wyłóż fasolkę na tosty, na wierzch połóż jajka sadzone (przekrój je na pół, jeśli trzeba) i posyp cheddarem. Podawaj od razu, póki wszystko jest gorące."
],
"Kanapki z polędwicą sopocką i twarogiem": [
  "Przełóż 100 g twarogu do miski, dodaj szczyptę soli i pieprzu i rozgnieć widelcem na kremową masę.",
  "Pokrój pomidor w plasterki grubości ok. 5 mm. Opłucz i osusz rukolę.",
  "Posmaruj 3 kromki chleba twarogiem. Ułóż 100 g polędwicy sopockiej, plastry pomidora i rukolę, posyp szczyptą pieprzu i podawaj od razu."
],
"Kanapki ze schabem pieczonym i chrzanem": [
  "Wyjmij 120 g schabu upieczonego dzień wcześniej z lodówki 10 min przed jedzeniem i pokrój w cienkie plastry grubości ok. 3 mm, najlepiej ostrym nożem.",
  "Pokrój ogórek kiszony wzdłuż w cienkie plasterki.",
  "Posmaruj 3 kromki chleba 5 g masła, a potem cienko 1 łyżeczką chrzanu.",
  "Ułóż plastry schabu i ogórka, dopraw pieprzem i podawaj od razu."
],
"Grzanki z oscypkiem i żurawiną": [
  "Rozgrzej piekarnik do 200°C (góra-dół, grill) i wyłóż blachę papierem do pieczenia. Pokrój 60 g oscypka w plastry grubości ok. 3 mm.",
  "Ułóż 3 kromki chleba na blasze. Na każdej połóż po kilka plastrów szynki (razem 80 g) i plastry oscypka.",
  "Zapiekaj 5 min, aż ser się roztopi i lekko zrumieni. Możesz też smażyć grzanki na patelni pod przykryciem na małym ogniu 5 min.",
  "Przełóż na talerz i podawaj od razu, posypane 20 g żurawiny lub z żurawiną obok."
],
"Burrito śniadaniowe z jajkiem i kiełbasą": [
  "Pokrój 50 g kiełbasy w kostkę ok. 5 mm. 20 g cheddara zetrzyj. 3 jajka roztrzep ze szczyptą soli i pieprzu.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Wrzuć kiełbasę i smaż 3 min, mieszając, aż się zarumieni. Dodaj jajka i mieszaj 2 min, aż się ściną, ale będą wilgotne. Przełóż na talerz.",
  "Podgrzej 50 g fasoli w małym garnku na małym ogniu 2 min, lekko ją rozgniatając widelcem. Tortillę podgrzej na suchej patelni 30 sekund z każdej strony.",
  "Na środek tortilli wyłóż fasolę, jajecznicę z kiełbasą, 50 g salsy i ser. Zagnij boki do środka i zwiń ciasno od dołu.",
  "Połóż burrito łączeniem do dołu na suchej patelni na średnim ogniu i opiekaj 1–2 min z każdej strony, aż się zrumieni. Podawaj od razu."
],
"Kanapki ze szprotkami, jajkiem i cebulką": [
  "Włóż 1 jajko do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajko zimną wodą na 3 min.",
  "Obierz cebulę i pokrój w cienkie plasterki lub piórka. Jeśli jest bardzo ostra, zalej ją na 1 min wrzątkiem i odcedź. Ogórek kiszony pokrój w plasterki.",
  "Obierz jajko i pokrój w plastry grubości ok. 5 mm. Odsącz 100 g szprotek z oleju na ręczniku papierowym.",
  "Na 3 kromkach chleba ułóż szprotki, plastry jajka, cebulę i ogórka. Dopraw pieprzem i podawaj od razu."
],
"Grzanki z guacamole, jajkiem i chili": [
  "Opiecz 3 kromki chleba w tosterze lub na suchej patelni po 1–2 min z każdej strony, aż będą złociste i chrupiące.",
  "Przekrój chili, usuń nasiona (jeśli nie lubisz ostrego) i pokrój w cienkie plasterki.",
  "Rozgrzej patelnię na średnim ogniu z kilkoma kroplami oleju. Rozbij 2 jajka i smaż 2–3 min, aż białka się zetną, a żółtka będą płynne. Dopraw szczyptą soli i pieprzu.",
  "Posmaruj grzanki 80 g guacamole, ułóż 50 g szynki i jajka sadzone (przekrój je na pół, jeśli trzeba). Posyp plasterkami chili i podawaj od razu."
],
"Kanapki z pastą z fasoli i suszonymi pomidorami": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Odsącz i przepłucz 120 g fasoli. Odsącz z oleju 20 g pomidorów suszonych i pokrój drobno; jeśli są twarde, zalej je na 5 min gorącą wodą. Obierz ząbek czosnku.",
  "Zblenduj fasolę z pomidorami, czosnkiem, szczyptą soli i pieprzu na gęstą pastę. Jeśli jest zbyt sucha, dodaj 1–2 łyżki wody; spróbuj i w razie potrzeby dopraw.",
  "Obierz jajka i pokrój w plastry grubości ok. 5 mm. Posmaruj 3 kromki chleba pastą, ułóż jajka i posyp szczyptą pieprzu. Podawaj od razu.",
  "💡 Pasta wytrzyma w szczelnym pojemniku w lodówce 3 dni."
],
"Kanapki z serem pleśniowym, gruszką i orzechami": [
  "Umyj gruszkę, przekrój na pół, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. 50 g sera pleśniowego pokrój w cienkie plasterki. 15 g orzechów włoskich posiekaj grubo.",
  "Na 3 kromkach chleba ułóż 60 g szynki, plasterki sera i gruszki. Posyp orzechami i szczyptą pieprzu.",
  "Jeśli wolisz ciepłe kanapki, zapiekaj je 5 min w piekarniku nagrzanym do 200°C, aż ser się roztopi. Na zimno podawaj od razu."
],
"Croque madame z jajkiem": [
  "Rozłóż 4 kromki chleba tostowego. Na 2 kromkach ułóż 60 g szynki i 40 g sera żółtego w plasterkach, przykryj pozostałymi kromkami i lekko dociśnij.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu, dodaj 10 g masła i rozprowadź po dnie, gdy się roztopi.",
  "Połóż kanapki i smaż po 2–3 min z każdej strony, aż chleb będzie złocisty, a ser roztopiony. Przełóż na talerze.",
  "Na tej samej patelni, dodając kilka kropel oleju, usmaż 2 jajka sadzone 2–3 min, aż białka się zetną, a żółtka pozostaną płynne. Dopraw szczyptą soli i pieprzu.",
  "Na każdej kanapce połóż jajko sadzone i podawaj od razu."
],
"Kanapki z pastą z makreli i rzodkiewką": [
  "Obierz 80 g makrely wędzonej ze skóry i ości, a mięso rozdrobnij widelcem w misce, sprawdzając, czy nie zostały drobne ości.",
  "Posiekaj szczypiorek drobno. Umyj 4 rzodkiewki i pokrój w cienkie plasterki.",
  "Dodaj do makreli 100 g twarogu i szczypiorek. Rozgnieć widelcem na pastę, dopraw ¼ łyżeczki pieprzu i spróbuj; soli zwykle nie trzeba, bo makrela jest słona.",
  "Posmaruj pastą 3 kromki chleba i ułóż plasterki rzodkiewki. Podawaj od razu.",
  "💡 Pasta wytrzyma w szczelnym pojemniku w lodówce 2 dni."
],
"Kanapki z pastą z ciecierzycy i jajkiem": [
  "Włóż 2 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Odsącz 120 g ciecierzycy i przepłucz na sitku. Wrzuć do miski i rozgnieć widelcem lub tłuczkiem, aż będzie dość gładka, z drobnymi grudkami.",
  "Dodaj 1 łyżkę jogurtu, szczyptę soli i ¼ łyżeczki pieprzu i wymieszaj. Jeśli pasta jest za sucha, dodaj łyżkę wody.",
  "Umyj ogórka i pokrój w plasterki. Obierz jajka i pokrój w plastry grubości ok. 5 mm.",
  "Posmaruj 3 kromki chleba pastą, ułóż plastry jajka i ogórka. Podawaj od razu."
],
"Kanapka z mozzarellą, pesto i szynką na bagietce": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Przekrój 120 g bagietki wzdłuż na pół.",
  "Posmaruj obie połówki 1 łyżką pesto. Pomidor pokrój w plasterki grubości ok. 5 mm, a 60 g mozzarelli w plastry lub rozerwij na kawałki.",
  "Na dolnej połówce ułóż 60 g szynki, mozzarellę i pomidora, dopraw szczyptą pieprzu. Przykryj drugą połówką.",
  "Zapiekaj na blasze 5 min, aż ser się roztopi, a skórka stanie się chrupiąca. Odstaw na 1 min, przekrój na pół i podawaj od razu."
],
"Bułka z jajkiem, kiełkami i serkiem kanapkowym": [
  "Włóż 3 jajka do garnka, zalej zimną wodą tak, żeby przykryła je na ok. 1 cm. Zagotuj na dużym ogniu, a od wrzenia gotuj 9 min na średnim ogniu. Odlej wodę i zalej jajka zimną wodą na 3 min.",
  "Obierz jajka i pokrój w plastry grubości ok. 5 mm. Pomidor pokrój w plasterki. Opłucz i osusz kiełki.",
  "Przekrój 2 bułki w poziomie i posmaruj obie połówki 40 g serka kanapkowego.",
  "Na dolnych połówkach ułóż plastry jajek i pomidora, dopraw szczyptą soli i pieprzu, dodaj kiełki. Przykryj górą bułek i podawaj od razu."
],
"Tosty z masłem migdałowym, bananem i skyrem": [
  "Opiecz 3 kromki chleba tostowego w tosterze lub na suchej patelni po 1–2 min z każdej strony, aż będą złociste.",
  "Obierz banana i pokrój w plasterki grubości ok. 5 mm. Posmaruj ciepłe tosty 20 g masła migdałowego, ułóż plasterki banana i posyp ½ łyżeczki cynamonu.",
  "Przełóż 250 g skyru do miseczki, posyp szczyptą cynamonu i podawaj obok tostów."
],
"Placuszki z białek i płatków z borówkami": [
  "Do blendera włóż 150 g białek jaj, 1 jajko, 50 g płatków owsianych, 20 g odżywki białkowej i 1 łyżeczkę proszku do pieczenia. Zblenduj przez ok. 30 sekund, aż masa będzie gładka. Odstaw na 5 min, żeby płatki napęczniały.",
  "Umyj 125 g borówek i osusz je. 100 g skyru przełóż do miseczki.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu (bez tłuszczu lub z kilkoma kroplami oleju). Nalewaj ciasto po ok. 3 łyżki, formując placuszki o średnicy ok. 8 cm.",
  "Smaż 2–3 min, aż na wierzchu pojawią się pęcherzyki, a brzegi się zetną. Odwróć i smaż 1–2 min, aż będą złociste i ścięte w środku.",
  "Podawaj ciepłe ze skyrem i borówkami.",
  "💡 Placuszki można zamrozić; odgrzewaj je w tosterze lub na patelni."
],
"Gofry z odżywką białkową, truskawkami i skyrem": [
  "Rozgrzej gofrownicę. W misce wymieszaj 60 g mąki, 30 g odżywki białkowej i 1 łyżeczkę proszku do pieczenia.",
  "W drugiej misce roztrzep 2 jajka ze 150 ml mleka. Wlej do suchych składników i mieszaj, aż nie będzie grudek; ciasto ma być gęste jak śmietana. Odstaw na 5 min.",
  "Umyj 150 g truskawek, odetnij szypułki i pokrój w plasterki lub ćwiartki. 100 g skyru przełóż do miseczki.",
  "W razie potrzeby wysmaruj gofrownicę odrobiną oleju. Nalej ciasto i piecz 3–4 min, aż gofry będą złociste i łatwo odejdą od płyty. Piecz kolejne porcje do wyczerpania ciasta.",
  "Podawaj gorące ze skyrem i truskawkami."
],
"Naleśniki z twarogiem i rabarbarem": [
  "W misce rozmieszaj 60 g mąki z 2 jajkami i 100 ml mleka na gładką masę, potem wlej resztę mleka (razem 200 ml) i dodaj szczyptę soli. Odstaw na 10 min.",
  "W tym czasie umyj 150 g rabarbaru i pokrój w kawałki ok. 1 cm. Włóż do garnka z 1 łyżką miodu i 2 łyżkami wody. Duś pod przykryciem na małym ogniu 5 min, aż zmięknie. Odstaw.",
  "Rozgrzej patelnię (ok. 22 cm) na średnim ogniu i natłuść ją 1 łyżeczką oleju. Wlej chochelkę ciasta i przechyl patelnię, żeby rozlało się cienko. Smaż 1–2 min, aż brzegi się oderwą, odwróć i smaż 30–40 sekund. Powtórz z resztą ciasta.",
  "Rozgnieć 200 g twarogu widelcem. Na każdy naleśnik wyłóż twaróg i rabarbar, zwiń lub złóż w trójkąt. Podawaj ciepłe lub letnie."
],
"Placuszki bananowo-owsiane z masłem migdałowym": [
  "Do blendera włóż 2 jajka, obranego banana, 60 g płatków owsianych i 20 g odżywki białkowej. Zblenduj ok. 30 sekund, aż masa będzie gładka. Odstaw na 3 min.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Nalewaj ciasto po ok. 2–3 łyżki, formując placuszki o średnicy ok. 8 cm.",
  "Smaż 2 min, aż na wierzchu pojawią się pęcherzyki, a brzegi się zetną. Odwróć ostrożnie i smaż 1–2 min, aż będą złociste i ścięte.",
  "Ułóż placuszki na talerzu, dodaj 150 g jogurtu greckiego i polej 15 g masła migdałowego. Podawaj od razu."
],
"Racuchy z jabłkiem na jogurcie": [
  "W misce wymieszaj 60 g mąki z 1 łyżeczką proszku do pieczenia i szczyptą soli. Dodaj 1 jajko i 150 g jogurtu naturalnego i mieszaj, aż ciasto będzie gładkie i gęste.",
  "Umyj jabłko, obierz, usuń gniazdo nasienne i pokrój w cienkie plasterki lub kostkę ok. 5 mm. Wmieszaj do ciasta.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Nakładaj ciasto łyżką, formując racuchy o średnicy ok. 7 cm.",
  "Smaż po 3 min z każdej strony, aż będą złociste, a w środku ścięte; patyczek wbity w środek ma wyjść suchy. Zmniejsz ogień, jeśli zbyt szybko się rumienią.",
  "Wyjmij na ręcznik papierowy i podawaj ciepłe z 200 g skyru."
],
"Placuszki jaglane z morelami i skyrem": [
  "Przepłucz 60 g kaszy jaglanej na sitku pod gorącą wodą. Wsyp do garnka z 150 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały, przykryj i gotuj 15 min, aż kasza wchłonie wodę. Odstaw na 5 min i ostudź.",
  "Do blendera włóż ostudzoną kaszę, 2 jajka i 20 g mąki. Zblenduj na gęstą, w miarę gładką masę.",
  "Umyj 3 morele, przekrój na pół, usuń pestki i pokrój w ćwiartki lub kostkę.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Nakładaj masę łyżką, formując placuszki o średnicy ok. 7 cm. Smaż 3 min z każdej strony, aż będą złociste i ścięte.",
  "Podawaj ciepłe z 200 g skyru, morelami i 1 łyżeczką miodu."
],
"Naleśniki gryczane z jajkiem i szynką": [
  "W misce rozmieszaj 60 g mąki gryczanej z 1 jajkiem i 150 ml mleka, dodaj szczyptę soli i mieszaj na gładkie, rzadkie ciasto. Odstaw na 10 min. W tym czasie zetrzyj 30 g sera żółtego, pokrój 50 g szynki w paski i opłucz 50 g szpinaku.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu. Wlej całe ciasto i rozprowadź cienko, przechylając patelnię. Smaż 1–2 min, aż spód się zetnie.",
  "Pośrodku naleśnika wbij 1 jajko, a wokół niego rozłóż szynkę, ser i szpinak. Dopraw szczyptą soli i pieprzu.",
  "Zmniejsz ogień na mały i zegnij brzegi naleśnika ku środkowi, tak żeby powstał kwadrat z odsłoniętym jajkiem. Przykryj pokrywką i smaż 3–4 min, aż białko się zetnie, a żółtko będzie lekko płynne.",
  "Przełóż ostrożnie łopatką na talerz i podawaj od razu, póki ser jest roztopiony."
],
"Szarpany omlet cesarski z musem jabłkowym": [
  "W misce roztrzep 3 jajka ze 150 ml mleka, dodaj 50 g mąki, 20 g odżywki białkowej i szczyptę soli. Mieszaj trzepaczką, aż nie będzie grudek; ciasto ma być gęste i gładkie.",
  "Rozgrzej 10 g masła na patelni z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu. Wlej ciasto.",
  "Smaż 3 min, aż spód się zrumieni, a wierzch zacznie się ścinać. Zmniejsz ogień na mały, przykryj pokrywką i smaż 3 min, aż ciasto będzie ścięte.",
  "Odwróć omlet, a następnie porwij go łopatką lub dwoma widelcami na nieregularne kawałki. Smaż 2–3 min, mieszając, aż kawałki będą złociste z brzegów.",
  "Przełóż na talerz i podawaj od razu z 100 g musu jabłkowego."
]
});
Object.assign(KROKI_PELNE, {
"Serniczki z patelni z malinami": [
  "Wyłóż 250 g twarogu do miski i rozgnieć go dokładnie widelcem, aż nie będzie dużych grudek. Dodaj 1 jajko, 30 g mąki, 1 łyżeczkę miodu i szczyptę soli, po czym wymieszaj na gęstą, jednolitą masę.",
  "Maliny (100 g) delikatnie przepłucz i osusz na ręczniku papierowym. Mrożone rozmroź wcześniej w miseczce i odlej nadmiar soku.",
  "Rozgrzej patelnię na średnim ogniu i wlej 1 łyżeczkę oleju, rozprowadzając go po całym dnie. Mokrymi dłońmi lub łyżką formuj z masy 4–5 małych placków grubości ok. 1,5 cm i układaj je na patelni w odstępach.",
  "Zmniejsz ogień do średnio małego i smaż serniczki po 3 min z każdej strony, aż spód się zezłoci, a brzegi zwarte. Przewracaj je ostrożnie szeroką łopatką, bo są delikatne.",
  "Ułóż serniczki na talerzu, obok nałóż 100 g jogurtu naturalnego i maliny. Podawaj od razu, gdy są ciepłe.",
  "💡 Jeśli masa za bardzo klei się do rąk, dodaj 1 łyżeczkę mąki więcej. Ostudzone serniczki wytrzymają w lodówce 2 dni."
],
"Naleśniki z mascarpone i truskawkami": [
  "W misce roztrzep 2 jajka z 200 ml mleka i szczyptą soli. Dosyp 60 g mąki, wymieszaj trzepaczką na gładkie ciasto bez grudek i odstaw na 10 min – wtedy naleśniki będą delikatniejsze.",
  "W tym czasie umyj 150 g truskawek, odetnij szypułki i pokrój owoce w cienkie plasterki. W osobnej miseczce wymieszaj 50 g mascarpone ze 100 g skyru, aż krem będzie jednolity.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju. Wlej ok. ⅓ szklanki ciasta i obróć patelnię, żeby ciasto pokryło całe dno.",
  "Smaż 1–2 min, aż brzegi się zetną i odejdą od patelni, następnie przewróć naleśnik i smaż jeszcze 30–40 sekund. Powtórz z resztą ciasta, odkładając naleśniki na talerz.",
  "Gdy naleśniki przestygną na tyle, by dało się je dotykać, posmaruj każdy kremem z mascarpone i skyru, ułóż truskawki i zwiń w rulon lub złóż w trójkąt. Podawaj od razu.",
  "💡 Nieusmażone ciasto możesz przygotować dzień wcześniej i trzymać w lodówce pod przykryciem – przed smażeniem po prostu je zamieszaj."
],
"Gofry z granatem i skyrem": [
  "Wyjmij pestki z połowy granatu: przekrój owoc, trzymaj połówkę nad miską pestkami w dół i opukuj grzbiet drewnianą łyżką, aż pestki wypadną. Usuń białe błonki.",
  "Włóż 2 gofry do tostera lub na suchą patelnię i podgrzewaj 2–3 min, aż będą ciepłe i lekko chrupiące.",
  "Połóż gofry na talerzu i nałóż na nie 250 g skyru. Posyp pestkami granatu i polej 1 łyżeczką miodu. Podawaj od razu, żeby gofry pozostały chrupiące."
],
"Quesadilla na słodko z serkiem proteinowym i bananem": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm. Rozłóż 2 tortille na desce.",
  "Na jednej tortilli rozsmaruj 200 g serka proteinowego, zostawiając 1 cm wolnego brzegu. Na drugiej rozsmaruj 15 g masła orzechowego (jeśli jest twarde, podgrzej je 10 sekund w mikrofalówce).",
  "Na serku ułóż plasterki banana i przykryj drugą tortillą masłem w dół, lekko dociskając dłonią.",
  "Rozgrzej suchą patelnię na średnim ogniu. Połóż quesadillę i opiekaj 2–3 min, aż spód się zarumieni i lekko zachrupie. Przewróć za pomocą talerza lub szerokiej łopatki i opiekaj drugą stronę 2 min.",
  "Przełóż na deskę, odczekaj 1 min, żeby nadzienie się ustabilizowało, i potnij na 4–6 trójkątów. Jedz od razu, póki jest ciepła."
],
"Placki z dyni ze skyrem": [
  "Dynię (200 g) obierz, usuń gniazdo nasienne i zetrzyj na tarce o drobnych oczkach. Jeśli puściła dużo soku, odciśnij ją lekko w dłoni.",
  "W misce wymieszaj dynię z 2 jajkami, 60 g mąki, 1 łyżeczką proszku do pieczenia, ½ łyżeczki cynamonu i szczyptą soli. Powinno wyjść gęste ciasto, z którego da się łyżką formować placki.",
  "Rozgrzej na patelni 1 łyżkę oleju na średnim ogniu. Nakładaj ciasto łyżką i lekko spłaszcz placki do grubości ok. 1 cm, tak aby się nie dotykały.",
  "Zmniejsz ogień do średnio małego i smaż po 3–4 min z każdej strony, aż będą złote, a w środku ścięte. Jeśli zbyt szybko brązowieją, zmniejsz ogień jeszcze bardziej.",
  "Podawaj placki ciepłe z 200 g skyru, polane 1 łyżeczką miodu i posypane szczyptą cynamonu.",
  "💡 Ostudzone placki możesz przechowywać w lodówce do 2 dni i odgrzać na suchej patelni lub w tosterze."
],
"Placuszki kukurydziane z salsą i szynką": [
  "W misce roztrzep 2 jajka ze 100 ml mleka. Dodaj 60 g mąki i szczyptę soli i wymieszaj na gładkie ciasto bez grudek.",
  "Kukurydzę (100 g) dokładnie odsącz z zalewy (mrożoną najpierw rozmroź) i wmieszaj do ciasta. Odstaw na 5 min, żeby mąka napęczniała.",
  "Rozgrzej patelnię na średnim ogniu i natłuść ją 1 łyżeczką oleju. Nakładaj łyżką ciasto, tworząc placuszki o średnicy ok. 7 cm.",
  "Smaż po 2–3 min z każdej strony, aż spód się zezłoci, a wierzch zacznie się ścinać i pokryje pęcherzykami. Zdejmij na talerz.",
  "Pokrój 60 g szynki w paski. Podawaj ciepłe placuszki z 80 g salsy i szynką, nakładając odrobinę salsy na każdy placuszek."
],
"Naleśniki z ricottą i szpinakiem": [
  "Roztrzep 2 jajka z 200 ml mleka i szczyptą soli, dosyp 60 g mąki i wymieszaj na gładkie ciasto. Odstaw na 10 min.",
  "W tym czasie obierz i drobno posiekaj 1 ząbek czosnku. Rozgrzej 1 łyżeczkę oleju na małej patelni na średnim ogniu, dodaj czosnek i smaż 30 sekund. Wsyp 80 g szpinaku i smaż 2 min, aż zwiędnie. Odlej ewentualny płyn.",
  "Przełóż szpinak do miski, ostudź 2 min i wymieszaj ze 150 g ricotty, szczyptą soli i szczyptą pieprzu.",
  "Rozgrzej patelnię z powłoką nieprzywierającą, wlej ok. ⅓ szklanki ciasta i rozprowadź je po dnie. Smaż 1–2 min z jednej strony, przewróć i smaż jeszcze 30 sekund. W ten sam sposób usmaż wszystkie naleśniki.",
  "Rozgrzej piekarnik do 180°C (góra-dół). Na środek każdego naleśnika nałóż nadzienie, zwiń w rulon i ułóż w naczyniu żaroodpornym szwem do dołu.",
  "Zapiekaj na środkowej półce 5 min, aż nadzienie się nagrzeje. Podawaj od razu."
],
"Placki owsiane z serkiem proteinowym i jeżynami": [
  "Zmiel 60 g płatków owsianych w blenderze lub młynku na drobną mąkę. Przesyp do miski i wymieszaj z 1 łyżeczką proszku do pieczenia.",
  "Dodaj 2 jajka i szczyptę soli i wymieszaj na gęste ciasto. Odstaw na 3–5 min, żeby płatki wchłonęły płyn. Jeśli masa jest zbyt zbita, dolej 1–2 łyżki wody.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Nakładaj ciasto po 2 łyżki, formując małe placki, i smaż po 2 min z każdej strony, aż się zezłocą.",
  "Jeżyny (125 g) opłucz i osusz. Placki ułóż na talerzu, dodaj 200 g serka proteinowego i jeżyny, a całość polej 1 łyżeczką miodu."
],
"Shake z kazeiną, masłem orzechowym i bananem": [
  "Banana obierz i połam na kawałki. Do blendera wlej 300 ml mleka, a następnie dodaj banana, 30 g kazeiny, 20 g masła orzechowego i 40 g płatków owsianych.",
  "Miksuj 40–60 sekund na wysokich obrotach, aż koktajl będzie gładki i bez kawałków płatków. Kazeina zagęści go bardziej niż zwykła odżywka, więc w razie potrzeby dolej 2–3 łyżki mleka.",
  "Przelej do szklanki i wypij od razu, bo po kilku minutach koktajl robi się jeszcze gęstszy."
],
"Zielone smoothie z białkiem roślinnym i jarmużem": [
  "Garść jarmużu umyj i oberwij liście od twardych łodyżek. Banana obierz, a jabłko umyj, usuń gniazdo nasienne i pokrój w ćwiartki (skórkę możesz zostawić).",
  "Do blendera wlej 300 ml napoju owsianego, dodaj jarmuż, banana, jabłko, 30 g białka roślinnego i 15 g nasion konopi.",
  "Miksuj 1 min na najwyższych obrotach, aż w koktajlu nie będzie widać kawałków liści. Jeśli jest za gęsty, dolej odrobinę wody.",
  "Przelej do szklanki i wypij od razu, bo zielony koktajl szybko się rozwarstwia."
],
"Smoothie z papają, jogurtem i izolatem": [
  "Papaję (200 g) obierz, usuń czarne pestki i pokrój miąższ w kawałki ok. 2 cm.",
  "Do blendera wlej 200 ml mleka, dodaj 200 g jogurtu naturalnego, papaję, 30 g izolatu białka i 30 g płatków owsianych.",
  "Miksuj ok. 1 min, aż smoothie będzie gładkie i jednolite. Jeśli jest za gęste, dolej 2–3 łyżki mleka lub wody.",
  "Przelej do szklanki i podawaj od razu. Dobrze smakuje schłodzone."
],
"Shake kawowy z odżywką i płatkami": [
  "Zaparz 1 łyżeczkę kawy w ok. 80 ml gorącej wody i odstaw na 10 min do przestygnięcia – najlepiej schłódź ją w lodówce lub zamrażarce.",
  "Banana obierz i połam na kawałki. Do blendera wlej 300 ml mleka i ostudzoną kawę, dodaj banana, 30 g odżywki białkowej, 50 g płatków owsianych oraz kilka kostek lodu (jeśli masz).",
  "Miksuj ok. 1 min, aż lód się rozkruszy, a płatki znikną w koktajlu. Wypij od razu."
],
"Koktajl z kefiru, porzeczek i otrąb": [
  "Porzeczki (100 g) opłucz i obierz z gałązek. Mrożone możesz dodać bez rozmrażania – koktajl będzie wtedy lepiej schłodzony. Banana obierz i połam na kawałki.",
  "Do blendera wlej 400 ml kefiru, dodaj porzeczki, banana, 20 g otrąb, 25 g odżywki białkowej i 1 łyżeczkę miodu.",
  "Miksuj 1 min, aż koktajl będzie gładki. Porzeczki mają drobne pestki, więc jeśli Ci przeszkadzają, przecedź całość przez sitko.",
  "Spróbuj i w razie potrzeby dosłódź odrobiną miodu. Wypij od razu, bo otręby szybko chłoną płyn."
],
"Smoothie bowl z jeżynami i granolą": [
  "Do blendera włóż 150 g jeżyn (najlepiej mrożonych), banana pokrojonego w kawałki i 200 g skyru. Jeśli jeżyny są świeże, dodaj kilka kostek lodu, żeby krem był gęsty.",
  "Miksuj 1–2 min, co jakiś czas zatrzymując blender i zgarniając masę ze ścianek, aż powstanie gęsty, gładki krem o konsystencji lodów. Nie dolewaj płynu.",
  "Przełóż krem do miski i wyrównaj wierzch łyżką.",
  "Posyp 40 g granoli i 10 g nasion chia. Jedz od razu, zanim granola zmięknie."
],
"Shake malinowy z kolagenem i skyrem": [
  "Maliny (150 g) opłucz; mrożone nie wymagają rozmrażania. Do blendera wlej 200 ml mleka.",
  "Dodaj 300 g skyru, maliny, 10 g kolagenu, 1 łyżeczkę miodu i 30 g płatków owsianych.",
  "Miksuj ok. 1 min, aż koktajl będzie gładki. Jeśli drobne pestki malin Ci przeszkadzają, przecedź go przez sitko.",
  "Przelej do dużej szklanki i wypij od razu."
],
"Smoothie mango-marakuja z jogurtem": [
  "Pół mango obierz i pokrój miąższ w kostkę. Marakuję przekrój na pół i wyjmij miąższ z pestkami łyżeczką do małej miseczki.",
  "Do blendera wlej 150 ml mleka, dodaj mango, 250 g jogurtu greckiego, 30 g odżywki białkowej i 40 g płatków owsianych.",
  "Miksuj 1 min, aż smoothie będzie gładkie i kremowe. Miąższ marakui zostaw na koniec, żeby pestki nie zostały rozdrobnione.",
  "Przelej do szklanki lub miski i wyłóż na wierzch miąższ marakui. Podawaj od razu."
],
"Koktajl czekoladowy z awokado i daktylami": [
  "Z 3 daktyli usuń pestki, jeśli je mają, i zalej owoce ciepłą wodą w małej miseczce. Odstaw na 5–10 min, aż zmiękną, a potem odlej wodę.",
  "Pół awokado obierz, usuń pestkę i pokrój miąższ na kawałki.",
  "Do blendera wlej 300 ml mleka, dodaj awokado, daktyle, 30 g odżywki białkowej, 1 łyżeczkę kakao i 40 g płatków owsianych.",
  "Miksuj ok. 1 min, aż koktajl będzie zupełnie gładki i kremowy. Spróbuj i wypij od razu."
],
"Koktajl z jogurtu pitnego z truskawkami i owsem": [
  "Truskawki (150 g) umyj i odetnij szypułki. Większe owoce przekrój na pół.",
  "Do blendera wlej 330 ml jogurtu pitnego, dodaj truskawki, 30 g odżywki białkowej i 40 g płatków owsianych.",
  "Miksuj ok. 1 min, aż koktajl będzie gładki, a płatki całkowicie się rozdrobnią. Przelej do szklanki i wypij od razu."
],
"Smoothie z mlekiem proteinowym i masłem migdałowym": [
  "Banana obierz i pokrój na kawałki. Do blendera wlej 500 ml mleka proteinowego.",
  "Dodaj banana, 15 g masła migdałowego i 40 g płatków owsianych.",
  "Miksuj 40–60 sekund na wysokich obrotach, aż smoothie będzie gładkie, a płatki całkowicie się rozdrobnią. Jeśli jest za gęste, dolej 2–3 łyżki wody.",
  "Przelej do dużej szklanki i wypij od razu, bo płatki z czasem gęstnieją."
],
"Koktajl z zsiadłego mleka z jagodami": [
  "Jagody (150 g) opłucz i odsącz. Mrożone możesz użyć od razu.",
  "Do blendera wlej 400 ml zsiadłego mleka i dodaj jagody, 25 g odżywki białkowej, 40 g płatków owsianych i 1 łyżeczkę miodu.",
  "Miksuj ok. 1 min, aż koktajl będzie gładki i fioletowy. Spróbuj i w razie potrzeby dodaj odrobinę miodu. Podawaj schłodzony."
],
"Shake z kawą, kakao i kolagenem": [
  "Zaparz 1 łyżeczkę kawy w ok. 80 ml gorącej wody i ostudź, najlepiej w lodówce przez 10 min.",
  "Banana obierz i połam na kawałki. Do blendera wlej 300 ml mleka i ostudzoną kawę, dodaj banana, 1 łyżeczkę kakao, 10 g kolagenu, 25 g odżywki białkowej i 30 g płatków owsianych oraz kilka kostek lodu (jeśli masz).",
  "Miksuj ok. 1 min, aż wszystko się połączy, a lód się rozkruszy. Wypij od razu."
],
"Jaglanka z dynią i pekanami": [
  "Kaszę jaglaną (60 g) przesyp na sitko i przepłucz gorącą wodą przez 30 sekund, aby usunąć goryczkę. Dynię (200 g) obierz, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach.",
  "W garnku zagotuj 300 ml mleka, wsyp kaszę, dodaj dynię i szczyptę soli. Zmniejsz ogień na mały, przykryj i gotuj 15 min, mieszając co kilka minut, żeby nic nie przywarło do dna.",
  "Gdy kasza jest miękka, a masa kremowa, zdejmij garnek z ognia. Odczekaj 1 min i wmieszaj 25 g odżywki białkowej oraz ½ łyżeczki cynamonu. Jeśli jaglanka jest zbyt gęsta, dolej łyżkę mleka.",
  "Pekany (15 g) pokrusz w dłoniach i posyp nimi jaglankę. Podawaj ciepłą.",
  "💡 Jaglankę możesz ugotować na zapas – po schłodzeniu zgęstnieje, więc przed odgrzaniem dolej odrobinę mleka."
],
"Kasza manna na mleku proteinowym z malinami": [
  "W rondelku zagotuj 400 ml mleka proteinowego na średnim ogniu, uważając, by nie wykipiało.",
  "Zmniejsz ogień na mały i wsypuj 60 g kaszy manny cienkim strumieniem, cały czas mieszając trzepaczką, aby nie powstały grudki. Gotuj 3 min, aż zgęstnieje.",
  "Przełóż kaszę do miski. Maliny (100 g) opłucz i połóż na wierzchu, polej 1 łyżeczką miodu i posyp 15 g posiekanych migdałów. Jedz od razu, gdy kasza jest ciepła."
],
"Amarantus ze skyrem i owocami": [
  "Truskawki (150 g) umyj, odetnij szypułki i pokrój w ćwiartki. Migdały (15 g) posiekaj grubo.",
  "Do miski przełóż 300 g skyru i wyrównaj wierzch. Ułóż na nim truskawki i polej 1 łyżeczką miodu.",
  "Posyp 40 g amarantusa ekspandowanego i posiekanymi migdałami. Jedz od razu, żeby amarantus pozostał chrupiący."
],
"Komosa na słodko z jabłkiem i cynamonem": [
  "Komosę ryżową (60 g) przepłucz na gęstym sitku pod zimną wodą przez ok. 1 min, aż woda będzie przejrzysta – w ten sposób usuniesz goryczkę.",
  "Wsyp komosę do garnka, zalej 250 ml mleka, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 15 min, aż komosa wchłonie mleko, a ziarenka się rozwiną.",
  "W tym czasie obierz jabłko, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach. Orzechy włoskie (15 g) posiekaj.",
  "Dodaj jabłko i ½ łyżeczki cynamonu do komosy i podgrzewaj 2 min, mieszając. Zdejmij z ognia, odczekaj 1 min i wmieszaj 25 g odżywki białkowej.",
  "Przełóż do miski i posyp orzechami. Podawaj ciepłą."
],
"Polenta śniadaniowa z jajkiem i parmezanem": [
  "Zagotuj 300 ml mleka z dużą szczyptą soli w średnim garnku na średnim ogniu. Zmniejsz ogień na mały i wsypuj 60 g błyskawicznej polenty cienkim strumieniem, stale mieszając trzepaczką.",
  "Gotuj 5 min, mieszając, aż polenta zgęstnieje i będzie odchodzić od ścianek. Zdejmij z ognia i wmieszaj 20 g startego parmezanu. Przykryj, żeby nie wystygła.",
  "Na suchej patelni z powłoką nieprzywierającą podsmaż 50 g szpinaku z odrobiną soli przez 1–2 min, aż zwiędnie. Przełóż go na talerz.",
  "Na tej samej patelni usmaż 2 jajka na kilku kroplach oleju na średnim ogniu przez 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne lub ścięte – według Twojego gustu.",
  "Nałóż polentę na talerz, dodaj szpinak i jajka sadzone. Posyp pieprzem i podawaj od razu."
],
"Kasza orkiszowa na słodko z gruszką": [
  "Kaszę orkiszową (60 g) przepłucz na sitku pod zimną wodą. Wsyp do garnka, zalej 300 ml mleka, dodaj szczyptę soli i zagotuj.",
  "Zmniejsz ogień na mały, przykryj i gotuj 20 min, od czasu do czasu mieszając, aż kasza będzie miękka, a mleko prawie całkiem się wchłonie.",
  "W tym czasie gruszkę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Orzechy laskowe (15 g) posiekaj.",
  "Zdejmij kaszę z ognia, odczekaj 1 min i wmieszaj 25 g odżywki białkowej oraz 1 łyżeczkę miodu. Przełóż do miski, dodaj gruszkę i posyp orzechami. Podawaj ciepłą."
],
"Płatki gryczane z kefirem i borówkami": [
  "Płatki gryczane (60 g) wsyp do miski i zalej niewielką ilością wrzątku, tak by ledwo je przykryła (ok. 80 ml). Przykryj talerzykiem i odstaw na 5 min, aż zmiękną.",
  "W osobnej misce wymieszaj 400 ml kefiru z 25 g odżywki białkowej, aż nie będzie grudek.",
  "Borówki (125 g) opłucz i odsącz. Z płatków odlej ewentualny nadmiar wody i wmieszaj je do kefiru.",
  "Przełóż do miski i obsyp borówkami. Jedz od razu."
],
"Ryż na mleku z musem jabłkowym": [
  "Ryż (70 g) przepłucz na sitku pod zimną wodą. Wsyp do garnka, zalej 400 ml mleka, dodaj szczyptę soli i zagotuj na średnim ogniu, uważając, żeby mleko nie wykipiało.",
  "Zmniejsz ogień na mały i gotuj 20 min, często mieszając, aż ryż będzie miękki, a masa kremowa. Jeśli zrobi się za gęsto, dolej 2–3 łyżki mleka.",
  "Zdejmij z ognia, odczekaj 1–2 min i wmieszaj 25 g odżywki białkowej – dzięki temu się nie zważy.",
  "Przełóż do miski, nałóż 100 g musu jabłkowego i posyp ½ łyżeczki cynamonu. Podawaj ciepły."
],
"Kasza jaglana z serkiem proteinowym i mango": [
  "Kaszę jaglaną (60 g) przepłucz gorącą wodą na sitku przez ok. 30 sekund. Wsyp do garnka, zalej 200 ml mleka, dodaj szczyptę soli i zagotuj.",
  "Zmniejsz ogień na mały, przykryj i gotuj 15 min, aż kasza będzie miękka i wchłonie prawie całe mleko. Odstaw na 3 min pod przykryciem.",
  "W tym czasie pół mango obierz i pokrój miąższ w kostkę ok. 1 cm.",
  "Przełóż kaszę do miski, dodaj 200 g serka proteinowego i mango. Posyp 10 g wiórków kokosowych i podawaj od razu."
]
});
Object.assign(KROKI_PELNE, {
"Płatki kukurydziane z mlekiem proteinowym i bananem": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm. Orzechy włoskie (15 g) pokrusz w dłoniach na mniejsze kawałki.",
  "Wsyp 60 g płatków kukurydzianych do miski i zalej 400 ml mleka proteinowego. Dodaj banana i orzechy, delikatnie wymieszaj łyżką, żeby plasterki zanurzyły się w mleku.",
  "Jedz od razu, zanim płatki zmiękną i stracą chrupkość."
],
"Wafle ryżowe z masłem orzechowym, bananem i skyrem": [
  "Banana obierz i pokrój w plasterki grubości ok. 5 mm.",
  "Na 4 wafle ryżowe rozsmaruj równomiernie 20 g masła orzechowego (po ok. 5 g na każdy wafel), a na wierzchu ułóż plasterki banana, lekko je dociskając.",
  "Skyr (300 g) wyłóż do miseczki i zjedz obok albo nałóż po łyżce na każdy wafel. Jedz od razu, żeby wafle pozostały chrupiące."
],
"Kasza bulgur na słodko z daktylami i jogurtem": [
  "Z 4 daktyli usuń pestki, jeśli je mają, i posiekaj owoce drobno. Bulgur (60 g) przepłucz na sitku pod zimną wodą.",
  "W garnku zagotuj 250 ml mleka ze szczyptą soli. Wsyp bulgur i daktyle, dodaj ½ łyżeczki cynamonu, zmniejsz ogień na mały, przykryj i gotuj 10 min, mieszając raz lub dwa razy.",
  "Gdy bulgur będzie miękki, a mleko się wchłonie, zdejmij garnek z ognia i odstaw pod przykryciem na 2 min.",
  "W miseczce wymieszaj 200 g jogurtu greckiego z 20 g odżywki białkowej na gładki krem.",
  "Przełóż ciepły bulgur do miski, dodaj jogurt z odżywką i posyp szczyptą cynamonu."
],
"Kuskus na słodko z morelami i pistacjami": [
  "Podgrzej 200 ml mleka w małym rondelku na średnim ogniu przez ok. 2 min, aż zacznie parować, ale jeszcze nie wrze.",
  "Kuskus (70 g) wsyp do miski, zalej gorącym mlekiem, przykryj talerzykiem i odstaw na 5 min. Następnie rozluźnij go widelcem.",
  "Morele (3 sztuki) umyj, usuń pestki i pokrój w kostkę ok. 1 cm. Pistacje (15 g) posiekaj grubo.",
  "Do kuskusu dodaj morele, 1 łyżeczkę miodu i połowę pistacji, delikatnie wymieszaj.",
  "Przełóż do miski, obok nałóż 200 g skyru i posyp resztą pistacji."
],
"Ciepła kasza gryczana z jajkiem i kefirem": [
  "Kaszę gryczaną (70 g) przepłucz na sitku. Wsyp do garnka, zalej 150 ml wody, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na najmniejszy, przykryj i gotuj 12 min, aż kasza wchłonie wodę. Odstaw pod przykryciem na 3 min.",
  "W tym czasie ogórka kiszonego pokrój w drobną kostkę, a szczypiorek posiekaj.",
  "Na patelni z powłoką nieprzywierającą rozgrzej kilka kropel oleju na średnim ogniu. Wbij 2 jajka i smaż 2–3 min, aż białko się zetnie. Dopraw szczyptą soli i pieprzu.",
  "Kaszę przełóż na talerz, połóż na niej jajka sadzone, obok ułóż ogórka i posyp szczypiorkiem. Kefir (300 ml) podaj w szklance do popicia lub polej nim kaszę."
],
"Kasza pęczak z jogurtem, jabłkiem i miodem": [
  "Pęczak (60 g) przepłucz pod zimną wodą. Wsyp do garnka z 200 ml wody i szczyptą soli, zagotuj, zmniejsz ogień na mały, przykryj i gotuj 20 min, aż kasza będzie miękka. Odcedź i ostudź przez 5 min.",
  "W misce wymieszaj 250 g jogurtu greckiego z 25 g odżywki białkowej na gładki krem. Dodaj przestudzoną kaszę i wymieszaj.",
  "Jabłko umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Orzechy włoskie (15 g) pokrusz.",
  "Dodaj jabłko i 1 łyżeczkę miodu do kaszy, wymieszaj i posyp orzechami.",
  "💡 Pęczak możesz ugotować dzień wcześniej i trzymać w lodówce w zamkniętym pojemniku – wtedy śniadanie złożysz w 5 min."
],
"Owsianka śliwkowa z twarogiem i cynamonem": [
  "Śliwki (4 sztuki) umyj, przekrój na pół, usuń pestki i pokrój w ósemki.",
  "W rondelku zagotuj 250 ml mleka na średnim ogniu. Wsyp 70 g płatków owsianych i dodaj śliwki. Zmniejsz ogień na mały i gotuj 5 min, mieszając, aż płatki zmiękną, a śliwki puszczą sok.",
  "W tym czasie w miseczce rozgnieć widelcem 150 g twarogu z 1 łyżeczką miodu.",
  "Owsiankę przełóż do miski, dodaj twaróg i posyp ¼ łyżeczki cynamonu. Podawaj ciepłą."
],
"Owsianka kawowa z bananem i gorzką czekoladą": [
  "Zaparz 100 ml mocnej kawy i odstaw na bok. Banana pokrój w plasterki. Czekoladę (10 g) zetrzyj na tarce o drobnych oczkach.",
  "W rondelku zagotuj 250 ml mleka. Wsyp 80 g płatków owsianych, zmniejsz ogień na mały i gotuj 4 min, mieszając.",
  "Wlej kawę i gotuj jeszcze 2 min, mieszając, aż owsianka zgęstnieje i będzie kremowa. Zdejmij z ognia.",
  "Odczekaj 1 min i wmieszaj 30 g odżywki białkowej, żeby się nie zważyła.",
  "Przełóż do miski, na wierzchu ułóż plasterki banana i posyp startą czekoladą."
],
"Owsianka czekoladowo-pomarańczowa z migdałami": [
  "Pomarańczę obierz, usuń białą błonkę i pokrój miąższ w kostkę ok. 1 cm, zbierając sok. Migdały (15 g) posiekaj grubo.",
  "W rondelku zagotuj 300 ml mleka z 1 łyżeczką kakao, mieszając trzepaczką. Wsyp 70 g płatków owsianych, zmniejsz ogień na mały i gotuj 5 min, mieszając, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wmieszaj 30 g odżywki białkowej.",
  "Przełóż do miski, wyłóż na wierzch pomarańczę z sokiem i posyp migdałami."
],
"Owsianka cytrynowa z borówkami i skyrem": [
  "Zetrzyj skórkę z dobrze umytej cytryny na drobnej tarce (ok. ½ łyżeczki), uważając, by nie zetrzeć białej, gorzkiej części.",
  "W rondelku zagotuj 250 ml mleka. Wsyp 70 g płatków owsianych, zmniejsz ogień na mały i gotuj 5 min, mieszając. Odstaw na 2 min.",
  "W miseczce wymieszaj 200 g skyru z 1 łyżeczką miodu i startą skórką cytryny.",
  "Przełóż owsiankę do miski, dodaj krem ze skyru i 100 g opłukanych borówek."
],
"Owsianka z tahini, daktylami i bananem": [
  "Z 2 daktyli usuń pestki, jeśli je mają, i posiekaj owoce drobno. Banana pokrój w plasterki.",
  "W rondelku zagotuj 250 ml mleka. Wsyp 60 g płatków owsianych, zmniejsz ogień na mały i gotuj 5 min, mieszając, aż owsianka zgęstnieje.",
  "Zdejmij z ognia, odczekaj 1 min i wmieszaj 30 g odżywki białkowej.",
  "Przełóż do miski, wyłóż banana i daktyle, a na wierzch polej 1 łyżką tahini."
],
"Owsianka z kiwi, siemieniem lnianym i jogurtem proteinowym": [
  "W rondelku zagotuj 200 ml mleka. Wsyp 70 g płatków owsianych i 10 g siemienia lnianego, zmniejsz ogień na mały i gotuj 5 min, często mieszając, aż owsianka zgęstnieje.",
  "Przełóż do miski i odstaw na 3–4 min do przestygnięcia, żeby jogurt nie ściął się od gorąca.",
  "Kiwi (2 sztuki) obierz i pokrój w półplasterki lub kostkę.",
  "Dodaj do owsianki 1 jogurt proteinowy i ułóż na wierzchu kiwi. Podawaj od razu."
],
"Płatki jęczmienne na mleku z gruszką i serkiem wiejskim": [
  "Gruszkę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm.",
  "W rondelku zagotuj 250 ml mleka. Wsyp 70 g płatków jęczmiennych, zmniejsz ogień na mały i gotuj 5–6 min, mieszając, aż płatki zmiękną. Na ostatnią minutę dodaj gruszkę.",
  "Przełóż do miski, dodaj 200 g serka wiejskiego i polej 1 łyżeczką miodu. Posyp szczyptą cynamonu i podawaj od razu."
],
"Owsianka z pieczoną brzoskwinią i ricottą": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Brzoskwinie (2 sztuki) umyj, przekrój na pół i usuń pestki.",
  "Ułóż połówki przekrojem do góry na blasze wyłożonej papierem do pieczenia i polej 1 łyżeczką miodu. Piecz na środkowej półce 12 min, aż brzegi zmiękną i lekko się zarumienią.",
  "W tym czasie w rondelku zagotuj 250 ml mleka, wsyp 60 g płatków owsianych i gotuj na małym ogniu 5 min, mieszając. Zdejmij z ognia, odczekaj 1 min i wmieszaj 20 g odżywki białkowej.",
  "Przełóż owsiankę do miski, dodaj 100 g ricotty i ułóż obok ciepłe brzoskwinie."
],
"Zapiekanka jaglana z twarogiem i jeżynami": [
  "Kaszę jaglaną (60 g) przepłucz gorącą wodą na sitku. Wsyp do garnka, zalej 200 ml mleka, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 15 min. Odstaw na 10 min do przestygnięcia.",
  "Rozgrzej piekarnik do 180°C (góra-dół) i wysmaruj małe naczynie żaroodporne kilkoma kroplami oleju lub odrobiną masła.",
  "W misce rozgnieć widelcem 150 g twarogu, dodaj 1 jajko i 1 łyżeczkę miodu i wymieszaj. Dodaj ostudzoną kaszę i dokładnie połącz.",
  "Przełóż masę do naczynia, wyrównaj powierzchnię i rozłóż na niej 125 g jeżyn, lekko je wciskając.",
  "Piecz na środkowej półce 25 min, aż wierzch się zetnie i lekko zarumieni. Podawaj na ciepło lub na zimno.",
  "💡 Po ostudzeniu zapiekanka wytrzyma w lodówce 3 dni – jest dobra na śniadanie do pracy."
],
"Słodka kasza gryczana z twarogiem, dżemem i orzechami": [
  "Kaszę gryczaną niepaloną (60 g) przepłucz na sitku. Wsyp do garnka, zalej 200 ml mleka i 100 ml wody, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 12 min, aż kasza będzie miękka.",
  "W tym czasie rozgnieć widelcem 150 g twarogu z 2–3 łyżkami mleka na gładszy, kremowy twaróg. Orzechy włoskie (15 g) posiekaj.",
  "Kaszę przełóż do miski, dodaj twaróg i 1 łyżkę dżemu, a na wierzchu posyp orzechami. Podawaj ciepłą."
],
"Ciepły bulgur z jajkami, pomidorem i fetą": [
  "Bulgur (60 g) przepłucz na sitku, wsyp do garnka ze 150 ml osolonej wody i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 10 min, aż woda się wchłonie. Odstaw pod przykryciem na 3 min.",
  "W tym czasie pomidor pokrój w kostkę ok. 1 cm, a fetę (50 g) pokrusz. Natkę pietruszki posiekaj.",
  "Rozgrzej na patelni 1 łyżeczkę oliwy na średnim ogniu. Wbij 3 jajka i smaż 3 min, aż białko się zetnie, a żółtko zostanie lekko płynne. Dopraw szczyptą soli i pieprzu.",
  "Bulgur rozluźnij widelcem i przełóż do miski. Dodaj pomidor, fetę i jajka sadzone, posyp natką."
],
"Kuskus po marokańsku z ciecierzycą i jajkami": [
  "Kuskus (60 g) wsyp do miski, dodaj szczyptę soli i zalej 80 ml wrzątku. Przykryj talerzykiem i odstaw na 5 min. Rozluźnij widelcem.",
  "W tym czasie pomidor pokrój w kostkę ok. 1 cm, a ciecierzycę (100 g) odsącz i opłucz.",
  "Na patelni rozgrzej kilka kropel oleju na średnim ogniu. Wsyp ciecierzycę, dodaj ½ łyżeczki kuminu i smaż 2 min. Dodaj pomidora, smaż 2 min, aż puści sok, i dopraw solą oraz pieprzem.",
  "Zrób łyżką 3 dołki w mieszance i wbij do nich 3 jajka. Przykryj i smaż na małym ogniu 5 min, aż białka się zetną, a żółtka będą jeszcze lekko płynne.",
  "Podawaj na kuskusie ze 100 g jogurtu greckiego i posiekaną natką pietruszki."
],
"Słodka polenta na mleku z borówkami i serkiem proteinowym": [
  "W rondelku zagotuj 250 ml mleka na średnim ogniu. Zmniejsz ogień na mały i wsypuj 60 g drobnej kaszy kukurydzianej cienkim strumieniem, stale mieszając trzepaczką.",
  "Gotuj 5–7 min, mieszając, aż polenta zgęstnieje i będzie kremowa. Jeśli zbyt szybko gęstnieje, dolej 2–3 łyżki mleka.",
  "Przełóż do miski, dodaj 200 g serka proteinowego i 100 g borówek, a całość polej 1 łyżeczką miodu. Podawaj ciepłą."
],
"Kasza orkiszowa ze szpinakiem, jajkami i parmezanem": [
  "Kaszę orkiszową (60 g) przepłucz na sitku, wsyp do garnka z ok. 250 ml osolonej wody i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 20 min, aż będzie miękka. Odcedź.",
  "W tym czasie obierz ząbek czosnku i posiekaj go drobno. Parmezan (20 g) zetrzyj na drobnej tarce.",
  "Rozgrzej 1 łyżeczkę masła na patelni na średnim ogniu. Wrzuć czosnek i smaż 30 sekund, po czym dodaj 60 g szpinaku i smaż 1–2 min, aż zwiędnie.",
  "Dodaj kaszę i parmezan, wymieszaj i podgrzewaj 1 min. Dopraw solą i pieprzem, a następnie przełóż na talerz.",
  "Na tej samej patelni usmaż 3 jajka na kilku kroplach oleju na średnim ogniu przez 2–3 min, aż białko się zetnie. Połóż jajka na kaszy i podawaj od razu."
],
"Owsianka nocna tiramisu z mascarpone i kawą": [
  "Zaparz 50 ml mocnej kawy i całkowicie ostudź (możesz ją schłodzić w lodówce).",
  "W misce wymieszaj 60 g płatków owsianych ze 100 ml mleka, ostudzoną kawą i 20 g odżywki białkowej.",
  "W osobnej miseczce utrzyj 200 g skyru z 30 g mascarpone na gładki krem.",
  "Do słoika lub szklanki wyłóż połowę masy owsianej, a następnie połowę kremu. Powtórz warstwy.",
  "Posyp wierzch 1 łyżeczką kakao, zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.). Jedz na zimno.",
  "💡 Owsianka wytrzyma w lodówce do 2 dni, ale kakao najlepiej posypać tuż przed jedzeniem."
],
"Owsianka nocna na kefirze z gruszką i imbirem": [
  "Gruszkę umyj, usuń gniazdo nasienne i zetrzyj na tarce o grubych oczkach. Kawałek imbiru obierz i zetrzyj na drobnej tarce – potrzebujesz ok. ¼ łyżeczki.",
  "W słoiku wymieszaj 70 g płatków owsianych z 250 ml kefiru, 25 g odżywki białkowej i imbirem.",
  "Dodaj startą gruszkę, wymieszaj, zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.).",
  "Rano posyp owsiankę 15 g posiekanych orzechów włoskich i jedz na zimno."
],
"Owsianka nocna szwarcwaldzka z wiśniami i czekoladą": [
  "W słoiku wymieszaj 60 g płatków owsianych ze 150 ml mleka, 200 g skyru i 20 g odżywki białkowej, aż nie będzie grudek.",
  "Na wierzch wyłóż 120 g wiśni. Mrożonych nie musisz rozmrażać – w lodówce same puszczą sok.",
  "Posyp 15 g startej gorzkiej czekolady, zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.). Jedz na zimno."
],
"Owsianka nocna marchewkowa z rodzynkami i orzechami": [
  "Marchewkę obierz i zetrzyj na tarce o drobnych oczkach.",
  "W słoiku wymieszaj 60 g płatków owsianych z 200 g skyru, 100 ml mleka, startą marchewką, 15 g rodzynek i ½ łyżeczki cynamonu.",
  "Zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.).",
  "Rano posyp owsiankę 15 g posiekanych orzechów włoskich i jedz na zimno."
],
"Muffinki owsiane z borówkami i skyrem": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Do 6 foremek na muffinki włóż papilotki lub natłuść je i wstaw do formy.",
  "W misce rozgnieć widelcem banana na gładką papkę. Dodaj 2 jajka i 150 g skyru i wymieszaj trzepaczką.",
  "Dosyp 70 g płatków owsianych, 20 g odżywki białkowej i 1 łyżeczkę proszku do pieczenia i wymieszaj do połączenia. Odstaw na 5 min, żeby płatki napęczniały.",
  "Wmieszaj delikatnie 80 g borówek. Ciasto rozłóż do foremek do ¾ wysokości.",
  "Piecz na środkowej półce 20 min, aż wierzch się zarumieni, a patyczek wbity w środek będzie suchy. Studź 5 min w formie.",
  "💡 Ostudzone muffinki wytrzymają w lodówce 3 dni, a w zamrażarce do 2 miesięcy."
],
"Owsiany crumble wiśniowy ze skyrem": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Wiśnie (200 g; mrożone rozmroź i odsącz nadmiar soku) wyłóż do małego naczynia żaroodpornego.",
  "W misce rozetrzyj palcami 40 g płatków owsianych z 1 łyżeczką miękkiego masła, 1 łyżką miodu i 15 g posiekanych migdałów, aż powstaną grudki.",
  "Rozsyp kruszonkę równomiernie na wiśniach.",
  "Piecz na środkowej półce 20 min, aż wierzch się zrumieni, a owoce zaczną bulgotać.",
  "W tym czasie wymieszaj 200 g skyru z 15 g odżywki białkowej na gładki krem. Podawaj crumble ciepły ze skyrem."
],
"Słoik z kaszą jaglaną, skyrem i owocami leśnymi": [
  "Kaszę jaglaną (60 g) przepłucz gorącą wodą na sitku. Wsyp do garnka, zalej 150 ml wody, dodaj szczyptę soli i zagotuj. Zmniejsz ogień na mały, przykryj i gotuj 15 min, aż woda się wchłonie. Odstaw na 5 min i ostudź.",
  "Owoce leśne (150 g) włóż do małego rondelka z 1 łyżeczką miodu i podgrzewaj na średnim ogniu 3–4 min, aż puszczą sok i zmiękną. Ostudź.",
  "Do słoika wyłóż połowę kaszy, następnie połowę ze 250 g skyru i połowę owoców. Powtórz warstwy, używając reszty składników.",
  "Posyp 15 g posiekanych migdałów. Jedz od razu lub przechowuj w lodówce do rana.",
  "💡 Kaszę możesz ugotować wieczorem – po schłodzeniu słoik złożysz w 2 min."
],
"Wegańska owsianka nocna z mango i nerkowcami": [
  "W słoiku wymieszaj 70 g płatków owsianych z 250 ml napoju sojowego, 30 g białka roślinnego i 10 g nasion chia. Mieszaj dokładnie, aż nie będzie grudek białka.",
  "Odstaw na 5 min i zamieszaj jeszcze raz, żeby chia się nie zbiła. Zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.).",
  "Rano pół mango obierz i pokrój miąższ w kostkę ok. 1 cm. Nerkowce (15 g) posiekaj grubo.",
  "Wyłóż mango i nerkowce na owsiankę i jedz na zimno."
],
"Owsianka nocna na skyrze pitnym z orzechami laskowymi": [
  "W słoiku wymieszaj 60 g płatków owsianych z 330 ml skyru pitnego i ½ łyżeczki cynamonu.",
  "Zakręć słoik i wstaw do lodówki na całą noc (min. 6 godz.).",
  "Rano wyjmij słoik z lodówki i wymieszaj owsiankę. Jeśli jest zbyt gęsta, dolej 2–3 łyżki mleka lub skyru pitnego.",
  "Banana obierz i pokrój w plasterki, a 15 g orzechów laskowych posiekaj grubo. Wyłóż na owsiankę i jedz na zimno."
],
"Szybkie bułeczki twarogowe z kubkiem mleka": [
  "Rozgrzej piekarnik do 190°C (góra-dół) i wyłóż blachę papierem do pieczenia.",
  "W misce rozgnieć widelcem 150 g twarogu. Dodaj 1 jajko i 1 łyżeczkę miodu i wymieszaj. Dosyp 60 g mąki pszennej, 1 łyżeczkę proszku do pieczenia i szczyptę soli, po czym wymieszaj łyżką na lepkie, miękkie ciasto.",
  "Zwilżonymi dłońmi uformuj z ciasta 4 bułeczki i ułóż je na blasze w odstępach 3 cm.",
  "Piecz na środkowej półce 20 min, aż się zarumienią i podrosną. Ostudź 5 min i podawaj ciepłe z 250 ml mleka.",
  "💡 Ostudzone bułeczki przechowuj w pojemniku do 2 dni; przed jedzeniem podgrzej je 5 min w piekarniku."
]
});
Object.assign(KROKI_PELNE, {
"Domowa granola z orzechami i skyrem": [
  "Rozgrzej piekarnik do 170°C (góra-dół) i wyłóż blachę papierem do pieczenia. Orzechy włoskie (15 g) posiekaj grubo.",
  "W misce wymieszaj 50 g płatków owsianych z orzechami, 1 łyżką miodu, 1 łyżeczką oleju i szczyptą soli, aż wszystkie płatki będą lekko pokryte.",
  "Rozłóż masę cienko na blasze. Piecz na środkowej półce 15 min, w połowie czasu przemieszaj, aż granola będzie złota. Pilnuj jej, bo szybko się przypala.",
  "Wyjmij blachę z piekarnika i zostaw granolę do całkowitego ostygnięcia – dopiero wtedy stanie się chrupiąca.",
  "Podawaj ostudzoną granolę z 250 g skyru i 100 g opłukanych borówek.",
  "💡 Granolę zrób na zapas – w szczelnym pojemniku wytrzyma 2 tygodnie."
],
"Wegańska miska z tofu, batatem, edamame i hummusem": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Batata (150 g) umyj, obierz i pokrój w kostkę ok. 1,5 cm. Wyłóż na blachę z papierem, skrop 1 łyżeczką oliwy, posyp szczyptą soli i wymieszaj. Piecz 20 min, aż zmięknie i się zrumieni.",
  "W tym czasie odsącz 180 g tofu i pokrusz je w dłoniach na nierówne kawałki. Edamame (100 g) zalej wrzątkiem w misce i odstaw na 3 min, po czym odcedź.",
  "Tofu wsyp na suchą patelnię z powłoką nieprzywierającą, dodaj ½ łyżeczki kurkumy i szczyptę soli. Smaż na średnim ogniu 5 min, mieszając, aż tofu się zrumieni i będzie mniej mokre.",
  "Na dno miski wyłóż garść szpinaku, a na nim ułóż batata, tofu i edamame.",
  "Dodaj 50 g hummusu, posyp 1 łyżeczką sezamu i podawaj od razu."
],
"Wytrawny skyr z ogórkiem, jajkami i koperkiem": [
  "Delikatnie włóż 2 jajka do wrzącej wody i gotuj 6 min na średnim ogniu. Przełóż do zimnej wody na 2 min, a następnie obierz.",
  "W tym czasie ogórek zetrzyj na tarce o grubych oczkach i odciśnij nadmiar soku w dłoniach. Koperek posiekaj drobno.",
  "W misce wymieszaj 250 g skyru z ogórkiem, koperkiem, szczyptą soli i szczyptą pieprzu.",
  "Przekrój jajka na pół. Wyłóż skyr do miski, ułóż na nim jajka i posyp 15 g pestek dyni.",
  "Podawaj z 2 kromkami chleba żytniego."
],
"Twaróg z truskawkami, bazylią i balsamico": [
  "Truskawki (200 g) umyj, odetnij szypułki i pokrój w ćwiartki. Skrop kilkoma kroplami octu balsamicznego i odstaw na 5 min, żeby puściły sok.",
  "W misce rozgnieć 200 g twarogu widelcem, dodaj 100 g skyru i 1 łyżeczkę miodu i wymieszaj na gładki krem.",
  "Kilka listków bazylii posiekaj grubo lub porwij w palcach, a pistacje (15 g) pokrusz.",
  "Przełóż twaróg do miski, wyłóż truskawki z sokiem i posyp bazylią oraz pistacjami."
],
"Serek proteinowy z gruszką, kakao i orzechami laskowymi": [
  "Gruszkę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Orzechy laskowe (20 g) posiekaj grubo.",
  "W misce wymieszaj 400 g serka proteinowego z 1 łyżeczką kakao i 1 łyżeczką miodu, aż masa będzie jednolita. Przełóż do miski lub szerokiego kubka i wyrównaj powierzchnię.",
  "Ułóż na wierzchu gruszkę i posyp orzechami. Spróbuj i w razie potrzeby dodaj jeszcze odrobinę miodu. Jedz od razu."
],
"Skyr z arbuzem, miętą i nasionami konopi": [
  "Arbuza (300 g) pokrój w kostkę ok. 2 cm i usuń wszystkie pestki. Jeśli puścił dużo soku, odsącz go na ręczniku papierowym, żeby skyr się nie rozwodnił. Kilka listków mięty posiekaj drobno.",
  "Wyłóż 300 g skyru do miski i wyrównaj wierzch. Dodaj arbuza i miętę.",
  "Posyp 40 g granoli oraz 15 g nasion konopi. Jedz od razu, żeby granola nie zmiękła."
],
"Omlet z serkiem wiejskim i świeżymi ziołami": [
  "Koperek i natkę pietruszki umyj, osusz i posiekaj drobno (po ok. 1 łyżce każdego).",
  "W misce roztrzep 3 jajka widelcem ze szczyptą soli i pieprzu, dodaj połowę serka wiejskiego (75 g z 150 g) i zioła.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na średnio małym ogniu. Wlej masę jajeczną i smaż pod przykryciem 4–5 min, aż wierzch się zetnie i nie będzie płynny.",
  "Na wierzch nałóż resztę serka (75 g) i złóż omlet na pół. Podawaj od razu z 2 kromkami chleba."
],
"Omlet ze szpinakiem, fetą i suszonymi pomidorami": [
  "Pomidory suszone (20 g) odsącz z zalewy i pokrój w paski. Fetę (40 g) pokrusz.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni z powłoką nieprzywierającą na średnim ogniu. Wrzuć 60 g szpinaku i smaż 1–2 min, aż zwiędnie. Dodaj pomidory i podsmaż 30 sekund.",
  "Roztrzep 4 jajka ze szczyptą soli i pieprzu, zalej nimi szpinak i zmniejsz ogień na mały. Przykryj i smaż 4 min, aż jajka się zetną.",
  "Posyp fetą, złóż omlet na pół i smaż jeszcze 1 min. Podawaj od razu z 2 kromkami chleba pełnoziarnistego."
],
"Omlet z pieczoną dynią, szałwią i parmezanem": [
  "Parmezan (15 g) zetrzyj na drobnej tarce. Dynię (150 g, już upieczoną) pokrój w kostkę ok. 1,5 cm. Kilka listków szałwii posiekaj lub zostaw w całości.",
  "W misce roztrzep 4 jajka z parmezanem, szczyptą soli i pieprzu.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na średnim ogniu. Wrzuć szałwię i dynię i podgrzewaj 2–3 min, aż dynia się lekko zarumieni.",
  "Zalej dynię jajkami, zmniejsz ogień na mały, przykryj i smaż 5 min, aż omlet się zetnie, a wierzch nie będzie płynny.",
  "Złóż omlet na pół lub przełóż w całości na talerz. Podawaj z kromką chleba."
],
"Omlet z szynką, groszkiem i parmezanem": [
  "Groszek (60 g) zalej wrzątkiem w miseczce i odstaw na 2 min, po czym odcedź. Szynkę (3 plastry) pokrój w paski, a parmezan (15 g) zetrzyj na drobnej tarce.",
  "W misce roztrzep 3 jajka z parmezanem, szczyptą soli i pieprzu. Dodaj groszek i szynkę.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na średnim ogniu. Wlej masę i smaż 3 min na średnio małym ogniu, aż spód się zetnie. Ostrożnie przewróć omlet lub złóż go na pół i smaż jeszcze 1–2 min.",
  "Przełóż na talerz i podawaj od razu z 2 kromkami chleba."
],
"Masala omlet z pomidorem, chili i kolendrą": [
  "Cebulę obierz i posiekaj w drobną kostkę. Pomidor pokrój w drobną kostkę. Papryczkę chili umyj, usuń nasiona (jeśli nie lubisz ostrego) i posiekaj bardzo drobno. Kolendrę posiekaj.",
  "W misce roztrzep 4 jajka ze szczyptą soli, ½ łyżeczki kurkumy, cebulą, pomidorem, chili i kolendrą.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Wlej masę i smaż 3 min, aż spód się zetnie i zrumieni.",
  "Przewróć omlet, używając talerza lub szerokiej łopatki, i smaż drugą stronę 2 min.",
  "Podawaj od razu z 2 kromkami chleba tostowego, najlepiej lekko opieczonymi w tosterze."
],
"Omlet chłopski z ziemniakami i kiełbasą": [
  "Ziemniaki (150 g, ugotowane) pokrój w plasterki grubości ok. 5 mm. Kiełbasę (60 g) i cebulę obraną ze skórki pokrój w kostkę ok. 1 cm. Szczypiorek posiekaj.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Wrzuć kiełbasę i cebulę i smaż 2 min, aż cebula się zeszkli. Dodaj ziemniaki i smaż 4–5 min, aż się zarumienią.",
  "Roztrzep 4 jajka ze szczyptą soli i pieprzu. Wlej na patelnię, zmniejsz ogień na mały i przykryj.",
  "Smaż 5 min, aż jajka się całkowicie zetną. Posyp szczypiorkiem i podawaj prosto z patelni."
],
"Omlet bananowy z masłem orzechowym": [
  "Banana obierz i połam na kawałki. Do blendera włóż 3 jajka, 100 g białek jaj, banana i 30 g płatków owsianych. Zmiksuj 30–40 sekund na gładką masę.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju.",
  "Wlej masę, zmniejsz ogień na mały i przykryj. Smaż 4–5 min, aż wierzch będzie ścięty. Możesz ostrożnie przewrócić omlet i smażyć 1 min z drugiej strony.",
  "Posmaruj omlet 15 g masła orzechowego, posyp szczyptą cynamonu i złóż na pół. Podawaj od razu."
],
"Omlet z kabanosami, pomidorkami i szczypiorkiem": [
  "Kabanosy (40 g) pokrój w plasterki grubości ok. 3 mm. Pomidorki koktajlowe (100 g) przekrój na pół. Szczypiorek posiekaj.",
  "Rozgrzej suchą patelnię z powłoką nieprzywierającą na średnim ogniu. Wrzuć kabanosy i smaż 2 min, aż puszczą tłuszcz.",
  "Roztrzep 4 jajka z odrobiną pieprzu (kabanosy są słone, więc sól dodaj dopiero na koniec) i wlej na patelnię. Ułóż na wierzchu pomidorki ściętą stroną do dołu.",
  "Zmniejsz ogień na mały, przykryj i smaż 4–5 min, aż jajka się zetną. Posyp szczypiorkiem i podawaj z 2 kromkami chleba razowego."
],
"Omlet francuski z emmentalerem i szczypiorkiem": [
  "Ser emmentaler (30 g) zetrzyj na tarce o grubych oczkach. Szczypiorek posiekaj drobno. Bagietkę (80 g) pokrój w kromki.",
  "Roztrzep 4 jajka widelcem ze szczyptą soli, aż nie będzie widać smug białka.",
  "Rozgrzej 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić. Wlej jajka i mieszaj szpatułką bez przerwy przez 1–2 min, aż spód się zetnie, a wierzch będzie jeszcze kremowy.",
  "Zdejmij patelnię z ognia, posyp środek serem i szczypiorkiem. Zwiń omlet w rulon, pomagając sobie szpatułką, i przełóż na talerz szwem do dołu. Podawaj z bagietką."
],
"Omlet Denver z szynką, papryką i cheddarem": [
  "Szynkę (60 g), paprykę (bez gniazda nasiennego) i obraną cebulę pokrój w kostkę ok. 1 cm. Ser cheddar (20 g) zetrzyj.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu z kilkoma kroplami oleju. Wrzuć cebulę, paprykę i szynkę i smaż 4 min, aż warzywa zmiękną.",
  "Roztrzep 3 jajka ze szczyptą soli i pieprzu i zalej nimi warzywa. Zmniejsz ogień na mały, przykryj i smaż 3–4 min, aż jajka się zetną.",
  "Posyp cheddarem, złóż omlet na pół i smaż jeszcze 1 min, aż ser się roztopi. Podawaj z 2 kromkami chleba tostowego."
],
"Frittata z batatem, jarmużem i cheddarem": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Batata (150 g) obierz i pokrój w drobną kostkę ok. 1 cm. Jarmuż (50 g) oberwij od twardych łodyg i poszatkuj. Cheddar (30 g) zetrzyj.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni nadającej się do piekarnika (bez plastikowych elementów) na średnim ogniu. Dodaj batata i szczyptę soli i smaż pod przykryciem 8 min, mieszając co 2 min, aż będzie miękki. Następnie dodaj jarmuż i smaż 2–3 min, aż zwiędnie.",
  "Roztrzep 4 jajka ze szczyptą soli i pieprzu i zalej nimi warzywa. Posyp cheddarem.",
  "Wstaw patelnię do piekarnika na 10 min, aż frittata się zetnie i lekko zarumieni. Odczekaj 2 min i pokrój na kawałki.",
  "💡 Jeśli nie masz patelni do piekarnika, przełóż całość do naczynia żaroodpornego."
],
"Frittata z kalafiorem, kurkumą i serem": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Kalafior (150 g) podziel na małe różyczki wielkości ok. 2 cm. Wrzuć do wrzącej osolonej wody i gotuj 4 min, po czym odcedź. Ser żółty (30 g) zetrzyj.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni nadającej się do piekarnika na średnim ogniu. Dodaj kalafior i ½ łyżeczki kurkumy i smaż 3–4 min, aż się lekko zrumieni.",
  "Roztrzep 4 jajka ze szczyptą soli i pieprzu. Zalej nimi kalafior, posyp serem i wstaw patelnię do piekarnika.",
  "Piecz 10 min, aż frittata się zetnie, a ser się zarumieni. Podawaj z kromką chleba."
],
"Pieczona feta z pomidorkami, jajkami i bagietką": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Bagietkę (60 g) pokrój w kromki.",
  "Fetę (100 g) połóż w środku małego naczynia żaroodpornego, a wokół ułóż 200 g pomidorków koktajlowych. Skrop 1 łyżeczką oliwy i posyp ½ łyżeczki oregano oraz szczyptą pieprzu.",
  "Piecz na środkowej półce 15 min, aż pomidorki popękają, a feta zmięknie i lekko się zarumieni.",
  "Wyjmij naczynie, zrób wśród pomidorków dwa miejsca i wbij 2 jajka. Wstaw z powrotem na 8 min, aż białka się zetną, a żółtka będą lekko płynne.",
  "Podawaj gorące z bagietką do maczania."
],
"Jajka zapiekane w awokado z boczkiem i serkiem wiejskim": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Awokado przekrój na pół, usuń pestkę i łyżeczką powiększ wgłębienia, wyjmując trochę miąższu (zjedz go lub dodaj do dania).",
  "Połówki ułóż w naczyniu żaroodpornym, tak by się nie przechylały (możesz je podeprzeć zmiętą folią aluminiową). Wbij do każdej połówki 1 jajko i dopraw solą i pieprzem.",
  "Piecz na środkowej półce 12–15 min, aż białko się zetnie.",
  "W tym czasie boczek (30 g) pokrój w paski i smaż na suchej patelni na średnim ogniu 4–5 min, aż będzie chrupiący. Odsącz na ręczniku papierowym.",
  "Podawaj awokado z pokruszonym boczkiem, 150 g serka wiejskiego i posiekanym szczypiorkiem."
],
"Jajka zapiekane w połówkach papryki z serem": [
  "Rozgrzej piekarnik do 200°C (góra-dół). Papryki (2 sztuki) umyj, przekrój wzdłuż wraz z szypułkami i usuń gniazda nasienne. Ser żółty (30 g) zetrzyj.",
  "Połówki papryki ułóż na blasze wyłożonej papierem do pieczenia, wydrążeniem do góry. Do każdej ostrożnie wbij 1 jajko (razem 4 jajka). Jeśli jajko się przelewa, część białka pozostaw w miseczce.",
  "Posyp serem i pieprzem. Piecz na środkowej półce 15–18 min, aż białko się zetnie, a papryka zmięknie.",
  "Podawaj od razu z 2 kromkami chleba."
],
"Łódeczki z cukinii zapiekane z jajkiem i szynką": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Cukinię umyj, odetnij końcówki i przekrój wzdłuż na pół. Łyżeczką wydrąż środek, zostawiając ścianki grubości ok. 1 cm. Parmezan (20 g) zetrzyj, a szynkę (3 plastry) pokrój w kostkę.",
  "Połówki ułóż na blasze wyłożonej papierem do pieczenia i lekko posól wnętrze.",
  "Włóż do łódeczek szynkę. Roztrzep 3 jajka widelcem ze szczyptą pieprzu i wlej równo do obu połówek. Posyp parmezanem.",
  "Piecz na środkowej półce 20 min, aż jajka się zetną, a cukinia zmięknie. Podawaj z kromką chleba."
],
"Jajka w kokilkach ze szpinakiem i łososiem": [
  "Rozgrzej piekarnik do 180°C (góra-dół). Wysmaruj 2 kokilki kilkoma kroplami oleju lub odrobiną masła.",
  "Garść szpinaku zalej wrzątkiem w miseczce na 1 min, odcedź i mocno odciśnij, po czym pokrój grubo. Łososia wędzonego (60 g) pokrój w paski.",
  "Podziel szpinak i łososia pomiędzy kokilki. Wbij 3 jajka (do jednej kokilki 2, do drugiej 1), dodaj po 1 łyżce śmietany (razem 30 g) i szczyptę pieprzu. Soli nie trzeba, bo łosoś jest słony.",
  "Ułóż kokilki na blasze i piecz 12 min, aż białko się zetnie, a żółtko pozostanie lekko płynne.",
  "W tym czasie opiecz 2 kromki chleba tostowego w tosterze. Podawaj kokilki z tostami."
],
"Frittata z kurczakiem, pieczarkami i natką": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Pierś z kurczaka (100 g) osusz i pokrój w drobną kostkę ok. 1 cm. Pieczarki (100 g) oczyść wilgotną ściereczką i pokrój w plasterki. Natkę pietruszki posiekaj.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni nadającej się do piekarnika na średnim ogniu. Wrzuć kurczaka, dopraw szczyptą soli i smaż 5 min, mieszając, aż mięso nie będzie różowe w środku.",
  "Dodaj pieczarki i smaż 4 min, aż odparuje płyn, a pieczarki się zarumienią.",
  "Roztrzep 4 jajka z natką, szczyptą soli i pieprzu i zalej nimi mięso z grzybami. Wstaw patelnię do piekarnika.",
  "Piecz 10 min, aż frittata się zetnie. Odczekaj 2 min i podawaj z kromką chleba."
],
"Zapiekane jajka z groszkiem, miętą i fetą": [
  "Rozgrzej piekarnik do 190°C (góra-dół). Kilka listków mięty posiekaj, a fetę (40 g) pokrusz. Bagietkę (60 g) pokrój w kromki.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni nadającej się do piekarnika na średnim ogniu. Dodaj 150 g groszku i smaż 3 min. Dopraw solą i pieprzem.",
  "Dodaj miętę i lekko rozgnieć groszek widelcem. Zrób w nim 3 dołki i wbij do nich 3 jajka. Posyp fetą.",
  "Zapiekaj w piekarniku 10–12 min, aż białka się zetną. Podawaj z bagietką."
],
"Szakszuka z cukinią, oliwkami i kozim serem": [
  "Cebulę obierz i posiekaj w drobną kostkę. Pół cukinii pokrój w kostkę ok. 1 cm. Oliwki (30 g) pokrój w plasterki. Kozi ser (40 g) pokrusz.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnim ogniu, dodaj cebulę i smaż 3 min, aż się zeszkli. Dodaj cukinię i smaż 3 min.",
  "Wlej 400 g pomidorów z puszki, rozgniatając je łyżką. Dodaj oliwki, szczyptę soli i pieprzu i duś pod przykryciem na małym ogniu 8 min, aż sos zgęstnieje.",
  "Zrób w sosie 3 dołki i wbij do nich 3 jajka. Posyp kozim serem, przykryj i gotuj 6–7 min na małym ogniu, aż białka się zetną.",
  "Pitę ogrzej 1 min na suchej patelni lub w tosterze. Podawaj szakszukę prosto z patelni, z pitą do maczania."
],
"Jajka zapiekane w ajvarze z fetą po bałkańsku": [
  "Rozgrzej patelnię na średnim ogniu. Wlej 100 g ajvaru i 200 g pomidorów z puszki, rozgniatając pomidory łyżką. Podgrzewaj 5 min, mieszając, aż sos będzie gorący i lekko zgęstnieje.",
  "Zrób w sosie 3 dołki i wbij do nich 3 jajka. Zmniejsz ogień na mały, przykryj i gotuj 6 min, aż białka się zetną, a żółtka będą lekko płynne.",
  "Posyp 50 g pokruszonej fety i podawaj od razu z 60 g bagietki pokrojonej w kromki."
],
"Gallo pinto – ryż z fasolą i jajkami sadzonymi": [
  "Ryż (60 g) przepłucz, wsyp do garnka ze 120 ml wody i szczyptą soli. Zagotuj, zmniejsz ogień na mały, przykryj i gotuj 12 min. Odstaw pod przykryciem na 5 min. Fasolę (120 g) odsącz i opłucz.",
  "W tym czasie cebulę obierz i posiekaj w drobną kostkę. Paprykę umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Kolendrę posiekaj.",
  "Rozgrzej na patelni kilka kropel oleju na średnim ogniu. Wrzuć cebulę i paprykę i smaż 4 min, aż zmiękną.",
  "Dodaj fasolę i ryż i smaż 4 min, mieszając, aż wszystko się podgrzeje. Dopraw solą i pieprzem.",
  "Na osobnej patelni usmaż 3 jajka na kilku kroplach oleju na średnim ogniu przez 2–3 min, aż białko się zetnie.",
  "Przełóż ryż z fasolą na talerz, połóż jajka, dodaj 50 g salsy i posyp kolendrą."
],
"Jajka w czyśćcu (uova in purgatorio) z parmezanem": [
  "Czosnek obierz i pokrój w cienkie plasterki. Parmezan (20 g) zetrzyj, a bazylię porwij na kawałki. Bagietkę (80 g) pokrój w kromki.",
  "Na patelni z powłoką nieprzywierającą na średnim ogniu rozgrzej kilka kropel oleju lub oliwy, dodaj czosnek i szczyptę chili i smaż 30 sekund. Wlej 300 g passaty i dopraw szczyptą soli i pieprzu.",
  "Duś na małym ogniu 5 min, aż sos lekko zgęstnieje.",
  "Zrób w sosie 3 dołki i wbij do nich 3 jajka. Przykryj i gotuj 5–6 min, aż białka się zetną, a żółtka będą lekko płynne.",
  "Posyp parmezanem i bazylią. Podawaj z bagietką do maczania."
],
"Jajka w sosie masala z chlebkiem naan": [
  "Cebulę obierz i posiekaj drobno. Kawałek imbiru (ok. 1 cm) obierz i zetrzyj na drobnej tarce.",
  "Rozgrzej na patelni kilka kropel oleju na średnim ogniu. Dodaj cebulę i smaż 4 min, aż się zeszkli. Dodaj imbir i 1 łyżeczkę curry i smaż 30 sekund, mieszając.",
  "Wlej 200 g pomidorów z puszki, rozgniatając je łyżką, dodaj 30 ml mleka kokosowego i szczyptę soli. Duś na małym ogniu 8 min, aż sos zgęstnieje.",
  "Zrób w sosie 4 dołki i wbij do nich 4 jajka. Przykryj i gotuj 6 min, aż białka się zetną, a żółtka będą lekko płynne.",
  "Chlebek naan ogrzej 1 min na suchej patelni lub w tosterze i podawaj do jajek."
]
});
Object.assign(KROKI_PELNE, {
"Kakaowe pancakes z wiśniami i skyrem": [
  "W dużej misce wymieszaj 50 g mąki owsianej, 1 łyżeczkę kakao, 20 g odżywki białkowej i 1 łyżeczkę proszku do pieczenia. Rozetrzyj łyżką ewentualne grudki kakao.",
  "W drugiej miseczce roztrzep widelcem 2 jajka ze 100 ml mleka. Wlej do suchych składników i mieszaj tylko do połączenia – ciasto ma być gęste i lekko grudkowate. Odstaw na 3 min, żeby mąka napęczniała.",
  "W rondelku podgrzewaj 100 g wiśni (świeżych lub mrożonych, bez pestek) na małym ogniu 4–5 min, aż puszczą sok i będą ciepłe.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju, rozprowadzonymi papierowym ręcznikiem. Nakładaj ciasto łyżką, formując placki o średnicy ok. 8 cm.",
  "Smaż po 2 min z każdej strony. Odwracaj, gdy na wierzchu pojawią się małe bąbelki, a brzegi się zetną – wierzch nie powinien być już płynny. Z ciasta wyjdzie 5–6 pancakes.",
  "Ułóż pancakes na talerzu, obok nałóż 150 g skyru i polej go ciepłymi wiśniami razem z sokiem.",
  "💡 Ciasto z odżywką szybko gęstnieje – jeśli po chwili jest zbyt gęste, dolej 1–2 łyżki mleka."
],
"Cytrynowe placuszki z ricottą i skyrem": [
  "Oddziel białka od żółtek 2 jajek – białka włóż do czystej, suchej miski bez śladów tłuszczu. Skórkę z cytryny zetrzyj na drobnej tarce, uważając, żeby nie zetrzeć białej, gorzkiej warstwy.",
  "W drugiej misce wymieszaj 150 g ricotty z 2 żółtkami, 40 g mąki pszennej, 1 łyżeczką proszku do pieczenia i skórką z cytryny, aż masa będzie gładka.",
  "Białka ubij ze szczyptą soli mikserem na sztywną pianę (ok. 3 min), aż po odwróceniu miski nie będą się przesuwać.",
  "Delikatnie połącz pianę z masą ricottową – najpierw wmieszaj 1 łyżkę piany, żeby rozluźnić masę, potem resztę, ruchami od dołu do góry, żeby nie stracić puszystości.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na małym ogniu i bardzo lekko ją natłuść. Nakładaj ciasto łyżką i smaż pod przykryciem 3 min, aż spód się zrumieni, potem odwróć i smaż jeszcze 2 min.",
  "Ułóż placuszki na talerzu, obok nałóż 100 g skyru i polej wszystko 1 łyżką miodu.",
  "💡 Placuszki najlepiej smakują od razu – ciasto z ubitą pianą opada, więc nie odkładaj go na później."
],
"Kokosowe placuszki z mango i skyrem": [
  "W misce wymieszaj 40 g mąki owsianej, 10 g wiórków kokosowych i 1 łyżeczkę proszku do pieczenia.",
  "Dodaj 2 jajka i 100 ml mleka i mieszaj widelcem do połączenia składników. Ciasto ma być gęste jak śmietana. Odstaw na 3 min.",
  "W tym czasie obierz pół mango, odkrój miąższ od pestki i pokrój w kostkę ok. 1 cm.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju. Nakładaj ciasto łyżką, formując niewielkie placuszki o średnicy ok. 7 cm.",
  "Smaż po 2 min z każdej strony, aż będą złote, a po wbiciu wykałaczki w środek wyjdzie sucha.",
  "Ułóż placuszki na talerzu, obok nałóż 200 g skyru, na wierzch połóż mango i polej całość 1 łyżeczką miodu.",
  "💡 Wiórki kokosowe możesz wcześniej podprażyć na suchej patelni 1–2 min – będą bardziej aromatyczne."
],
"Pancakes z chrupiącym boczkiem i syropem klonowym": [
  "W misce wymieszaj 60 g mąki pszennej, 20 g odżywki białkowej i 1 łyżeczkę proszku do pieczenia.",
  "Dodaj 1 jajko i 120 ml mleka i wymieszaj do połączenia – mogą zostać małe grudki. Odstaw ciasto na 5 min, żeby mąka napęczniała.",
  "Rozgrzej suchą patelnię na średnim ogniu. Połóż 40 g boczku w plastrach i smaż 5–6 min, odwracając, aż będzie chrupiący i zrumieniony. Przełóż na ręcznik papierowy, a na patelni zostaw cienką warstwę wytopionego tłuszczu.",
  "Na tej samej patelni, na średnim ogniu, nakładaj ciasto łyżką, formując placki o średnicy ok. 9 cm. Smaż 2 min, aż na wierzchu pojawią się bąbelki, odwróć i smaż jeszcze 1–2 min.",
  "Z ciasta wyjdzie 4–5 pancakes. Ułóż je na talerzu w stos, na wierzch połóż boczek (możesz go połamać) i polej 1 łyżką syropu klonowego.",
  "💡 Jeśli placki ciemnieją za szybko, zmniejsz ogień – wytopiony tłuszcz z boczku mocno przyspiesza rumienienie."
],
"Pieczony pancake dutch baby z owocami leśnymi": [
  "Włóż żeliwną patelnię (lub inną patelnię żaroodporną) do piekarnika i nagrzej go razem z nią do 220°C, w trybie góra-dół, na środkowej półce. Nagrzewaj co najmniej 10 min.",
  "W tym czasie zmiksuj blenderem lub wymieszaj trzepaczką 2 jajka, 40 g mąki pszennej, 100 ml mleka i szczyptę soli na gładkie, rzadkie ciasto bez grudek.",
  "Ostrożnie wyjmij gorącą patelnię (użyj rękawicy), wrzuć 1 łyżeczkę masła i obróć patelnią, żeby masło się rozpuściło i pokryło dno oraz boki.",
  "Natychmiast wlej ciasto na środek patelni i wstaw do piekarnika. Piecz 15 min, nie otwierając drzwiczek, aż pancake mocno wyrośnie, a brzegi się zrumienią i zrobią wysokie.",
  "Wyjmij pancake z piekarnika – po chwili środek opadnie, to normalne. Rozłóż na nim 100 g owoców leśnych.",
  "Podawaj jeszcze ciepły, ze 200 g skyru polanego 1 łyżeczką miodu.",
  "💡 Pancake dutch baby opada po kilku minutach, więc od razu zanieś go na stół."
],
"Placuszki marchewkowe z kremem twarogowym": [
  "Marchewkę obierz i zetrzyj na drobnej tarce. W misce wymieszaj ją z 50 g mąki owsianej, 15 g rodzynek, 1 łyżeczką proszku do pieczenia i ½ łyżeczki cynamonu.",
  "Dodaj 2 jajka i dokładnie wymieszaj. Masa ma być gęsta. Odstaw na 5 min – mąka owsiana napęcznieje.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju. Nakładaj masę łyżką, formując małe placuszki o średnicy ok. 6 cm, i lekko je spłaszcz.",
  "Smaż po 2–3 min z każdej strony na średnim lub małym ogniu, aż będą złote i ścięte w środku. Zbyt duży ogień przypali wierzch, a środek zostanie surowy.",
  "W tym czasie rozetrzyj 150 g twarogu widelcem z 1 łyżeczką miodu na gładki krem. Jeśli jest zbyt suchy, dodaj łyżkę mleka lub wody.",
  "Podaj placuszki z kremem twarogowym posypanym szczyptą cynamonu.",
  "💡 Placuszki możesz zrobić dzień wcześniej – podgrzej je 1 min na suchej patelni lub w tosterze."
],
"Wegańskie pancakes z białkiem roślinnym i masłem orzechowym": [
  "Banana obierz, pokrój w kawałki i zmiksuj blenderem ze 150 ml napoju sojowego na gładki, jednolity płyn.",
  "W misce wymieszaj 60 g mąki owsianej, 30 g białka roślinnego i 1 łyżeczkę proszku do pieczenia. Wlej bananowy płyn i mieszaj do połączenia. Odstaw na 3 min, bo białko roślinne gęstnieje.",
  "Jeśli ciasto jest za gęste, dolej 1–2 łyżki napoju sojowego lub wody. Ma spływać z łyżki, ale nie rozlewać się.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i lekko natłuść kilkoma kroplami oleju. Nakładaj ciasto łyżką, formując małe placki o średnicy ok. 7 cm.",
  "Smaż po 2 min z każdej strony. Odwracaj, gdy brzegi się zetną, a na wierzchu pojawią się bąbelki.",
  "Ułóż pancakes na talerzu i polej 15 g masła orzechowego – jeśli jest zbyt gęste, podgrzej je 10 sekund w mikrofalówce.",
  "💡 Pancakes bez jajek są delikatniejsze – odwracaj je szeroką łopatką, a nie widelcem."
],
"Bliny gryczane z łososiem wędzonym i śmietaną": [
  "W misce wymieszaj 50 g mąki gryczanej z 1 łyżeczką proszku do pieczenia i szczyptą soli.",
  "Dodaj 2 jajka oraz 120 ml maślanki i mieszaj, aż ciasto będzie gładkie i gęste jak śmietana. Odstaw na 10 min, żeby mąka gryczana napęczniała.",
  "W tym czasie posiekaj drobno koperek, a 80 g łososia wędzonego podziel na kawałki. 40 g śmietany wymieszaj z połową koperku.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i lekko ją natłuść. Nakładaj ciasto łyżką, formując małe, grube bliny o średnicy ok. 7 cm.",
  "Smaż po 2 min z każdej strony, aż się zrumienią i po dotknięciu będą sprężyste.",
  "Ułóż bliny na talerzu, na każdym połóż łyżkę śmietany z koperkiem i kawałek łososia, a na koniec posyp resztą koperku. Podawaj od razu.",
  "💡 Bliny można odgrzać w tosterze, ale łososia dodawaj dopiero na koniec."
],
"Rösti z jajkami sadzonymi, szynką i serem": [
  "Obierz 250 g ziemniaków i zetrzyj na tarce o dużych oczkach. Odciśnij mocno w ściereczce lub w dłoniach, żeby rösti było chrupiące, i wymieszaj ze szczyptą soli i pieprzu.",
  "Rozgrzej 1 łyżkę oleju na dużej patelni na średnim ogniu. Wyłóż ziemniaki w jednej warstwie, uformuj okrągły placek grubości ok. 1,5 cm i dociśnij łopatką.",
  "Smaż 5–6 min bez ruszania, aż spód się zrumieni i zetnie. Odwróć placek za pomocą talerza lub dużej łopatki i smaż drugą stronę 5–6 min, aż ziemniaki będą miękkie w środku.",
  "Połóż na placku 3 plastry szynki, a na nich 30 g startego sera żółtego. Przykryj patelnię na 1 min, żeby ser się roztopił, i przełóż rösti na talerz.",
  "Na tej samej patelni, na średnim ogniu, usmaż 2 jajka sadzone – smaż 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne. Dopraw szczyptą soli.",
  "Ułóż jajka na rösti i od razu podawaj, póki jest chrupiące.",
  "💡 Nie płucz startych ziemniaków – skrobia pomaga spoić placek."
],
"Kotlety jajeczne ze szczypiorkiem i jogurtem": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Od momentu wrzenia gotuj 9 min na średnim ogniu, potem zalej zimną wodą na 3 min i obierz.",
  "Obrane jajka posiekaj drobno nożem lub zetrzyj na tarce o grubych oczkach. Szczypiorek posiekaj drobno.",
  "W misce połącz posiekane jajka z 1 surowym jajkiem, 50 g twarogu, 20 g bułki tartej, szczypiorkiem, szczyptą soli i ¼ łyżeczki pieprzu. Wymieszaj i odstaw na 5 min, żeby bułka tarta wchłonęła wilgoć.",
  "Zwilżonymi dłońmi uformuj z masy 4 kotleciki grubości ok. 1,5 cm.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Smaż kotleciki po 3 min z każdej strony, aż się zrumienią i dobrze zetną.",
  "Pomidor umyj i pokrój w plastry. Podawaj kotlety ze 100 g jogurtu naturalnego i pomidorem.",
  "💡 Kotlety obracaj ostrożnie, szeroką łopatką – dopóki się nie zetną, są kruche."
],
"Wytrawne placuszki twarogowe ze szczypiorkiem": [
  "Szczypiorek umyj i posiekaj drobno. Pomidor umyj i pokrój w plasterki.",
  "W misce rozgnieć widelcem 200 g twarogu na drobne grudki. Dodaj 1 jajko, 40 g mąki pszennej, szczypiorek, szczyptę soli i ¼ łyżeczki pieprzu. Wymieszaj na jednolitą, gęstą masę.",
  "Zwilż dłonie wodą i formuj z masy płaskie placuszki o średnicy ok. 6 cm i grubości ok. 1 cm.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Smaż placuszki po 3 min z każdej strony, aż się zrumienią i zetną.",
  "Podawaj gorące z plasterkami pomidora, oprószonymi szczyptą soli.",
  "💡 Placuszki są dobre także na zimno – w lodówce wytrzymają 2 dni."
],
"Placki z czerwonej soczewicy z jogurtem i szpinakiem": [
  "Dzień wcześniej wsyp 70 g czerwonej soczewicy do miski, zalej zimną wodą z zapasem ok. 3 cm nad soczewicą i namaczaj całą noc. Rano odcedź na sitku.",
  "Zmiksuj soczewicę blenderem z 2 jajkami, ½ łyżeczki mielonego kminu rzymskiego (kuminu), szczyptą soli i 2–3 łyżkami wody na gładką, dość gęstą masę o konsystencji gęstej śmietany.",
  "Garść szpinaku opłucz, osusz i posiekaj drobno. Wmieszaj go do masy.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Wylej porcję masy i rozprowadź łyżką na cienki placek o średnicy ok. 12 cm.",
  "Smaż po 2–3 min z każdej strony, aż brzegi się zetną, a placek będzie złocisty. W razie potrzeby dodawaj po kilka kropel oleju. Z masy wyjdą 3–4 placki.",
  "Podawaj placki ze 150 g jogurtu naturalnego posypanego szczyptą kuminu.",
  "💡 Wodę z namaczania soczewicy zawsze wylewaj."
],
"Placki z batata z jajkiem sadzonym i fetą": [
  "Batata obierz i zetrzyj 200 g na tarce o grubych oczkach. W misce wymieszaj z 1 jajkiem, 20 g mąki owsianej i szczyptą soli.",
  "Rozgrzej 1 łyżeczkę oliwy na dużej patelni z powłoką nieprzywierającą na średnim ogniu. Nakładaj masę łyżką i formuj 4 płaskie placki o średnicy ok. 8 cm i grubości 1 cm.",
  "Smaż po 4 min z każdej strony na średnim ogniu, aż placki będą zrumienione, a środek miękki. Przełóż je na talerz i przykryj, żeby nie stygły.",
  "Na tej samej patelni usmaż pozostałe 2 jajka sadzone, 2–3 min, aż białko się zetnie, a żółtko zostanie płynne. Dopraw szczyptą soli.",
  "Szczypiorek posiekaj, a 50 g fety pokrusz palcami.",
  "Ułóż placki na talerzu, na nich jajka, posyp fetą i szczypiorkiem.",
  "💡 Batat puszcza sporo soku – jeśli masa jest zbyt rzadka, dodaj łyżkę mąki."
],
"Placki z kimchi i krewetkami po koreańsku": [
  "Jeśli krewetki są mrożone, rozmroź je i osusz. Pokrój 100 g krewetek na kawałki ok. 1 cm. 100 g kimchi odciśnij lekko i posiekaj drobno. Szczypiorek posiekaj.",
  "W misce wymieszaj 50 g mąki pszennej z 2 jajkami i 3 łyżkami wody na gęste ciasto bez grudek.",
  "Dodaj kimchi, krewetki i szczypiorek i wymieszaj dokładnie.",
  "Rozgrzej ½ łyżki oleju na dużej patelni na średnim ogniu, a potem zwiększ go odrobinę. Wylej połowę masy i rozprowadź na placek o średnicy ok. 15 cm.",
  "Smaż 3–4 min z każdej strony, aż placek będzie chrupiący na brzegach, a krewetki różowe i ścięte. Przełóż na talerz i powtórz z resztą oleju i masy.",
  "Pokrój placki na kawałki i podawaj gorące, z sosem sojowym do maczania (ok. 1 łyżka).",
  "💡 Im bardziej kwaśne i dojrzałe kimchi, tym wyraźniejszy smak placka."
],
"Arepas – kukurydziane placki z jajecznicą i serem": [
  "Zagotuj w garnku 250 ml wody ze szczyptą soli. Wsyp 80 g kaszy kukurydzianej, mieszając, i gotuj na małym ogniu 5–7 min, ciągle mieszając, aż powstanie bardzo gęsta, zbita masa. Zdejmij z ognia i ostudź 5 min.",
  "Zwilż dłonie i podziel masę na 2 części. Uformuj z każdej gruby placek o średnicy ok. 9 cm i grubości 2 cm.",
  "Rozgrzej 1 łyżeczkę oleju na patelni na średnim ogniu. Smaż placki po 5 min z każdej strony, aż pojawi się złocista skórka.",
  "W tym czasie 3 jajka roztrzep ze szczyptą soli i pieprzu. Wylej na drugą patelnię (lekko natłuszczoną) na średni ogień i mieszaj 2–3 min, aż się zetną, ale zostaną lekko wilgotne.",
  "Pomidor pokrój w plastry, a 30 g sera żółtego zetrzyj na tarce.",
  "Przekrój placki nożem jak bułki, ale nie do końca. Napełnij je jajecznicą, serem i plastrami pomidora. Podawaj od razu.",
  "💡 Placki są najlepsze świeże – po ostygnięciu twardnieją, więc odgrzej je 2 min na patelni."
],
"Grahamki z pastą z kurczaka curry": [
  "120 g ugotowanej piersi z kurczaka posiekaj bardzo drobno lub rozdrobnij widelcem na włókna.",
  "Wymieszaj kurczaka z 50 g jogurtu greckiego, 1 łyżeczką curry i szczyptą soli. Spróbuj i dopraw szczyptą pieprzu.",
  "Pomidor umyj i pokrój w plasterki. Garść sałaty opłucz i osusz.",
  "Przekrój 2 grahamki na pół i posmaruj dolne części pastą z kurczaka.",
  "Na pastę ułóż sałatę i plastry pomidora, przykryj górnymi połówkami.",
  "💡 Pasta w lodówce wytrzyma 2 dni – kanapki składaj tuż przed jedzeniem."
],
"Club sandwich z indykiem, jajkiem i boczkiem": [
  "Rozgrzej suchą patelnię na średnim ogniu. Połóż 20 g boczku w plastrach i smaż 3–4 min, odwracając, aż będzie chrupiący. Przełóż na ręcznik papierowy.",
  "Na wytopionym tłuszczu usmaż 1 jajko sadzone, 2–3 min, aż białko się zetnie. Żółtko ma być dobrze ścięte, żeby nie wyciekało z kanapki.",
  "Opiecz 3 kromki chleba tostowego w tosterze lub na suchej patelni, po ok. 1–2 min z każdej strony, aż będą złote.",
  "Pomidor umyj i pokrój w cienkie plasterki, garść sałaty opłucz. Każdą kromkę posmaruj cienko majonezem (łącznie 1 łyżeczka).",
  "Na pierwszą kromkę połóż sałatę i 100 g polędwicy z indyka, przykryj drugą kromką, na niej ułóż pomidor, jajko i boczek, a całość przykryj trzecią kromką.",
  "Przekrój kanapkę ostrym nożem na ukośne trójkąty. Jeśli chcesz, zepnij je wykałaczkami."
],
"Brik – tunezyjska tortilla z jajkiem i tuńczykiem": [
  "Odsącz tuńczyka z puszki z zalewy i rozdrobnij widelcem. Natkę pietruszki posiekaj drobno. Kapary (1 łyżeczka) osusz.",
  "Rozłóż 1 tortillę na desce. Na jednej połowie ułóż tuńczyka, kapary i natkę, zostawiając pośrodku wgłębienie na jajko oraz brzeg ok. 2 cm.",
  "Wbij do wgłębienia 1 jajko tak, żeby żółtko zostało w środku. Dopraw szczyptą soli i pieprzu. Drugie jajko wymieszaj z resztą tuńczyka lub wbij do osobnego dołka.",
  "Szybko złóż tortillę na pół, dociskając brzegi, żeby jajko nie wyciekło.",
  "Rozgrzej 1 łyżkę oleju na patelni na średnim ogniu. Połóż brik i smaż 2–3 min z każdej strony, aż będzie złocisty i chrupiący, a białko ścięte.",
  "Podawaj od razu, przekrojony ukośnie – żółtko ma być lekko płynne.",
  "💡 Jeśli wolisz mocniej ścięte jajko, smaż brik na mniejszym ogniu 4 min z każdej strony."
],
"Kaya toast po singapursku z jajkami na miękko": [
  "Zagotuj w garnku wodę. Gdy zawrze, ostrożnie opuść łyżką 3 jajka i gotuj 5 min na średnim ogniu, żeby były bardzo miękkie.",
  "W tym czasie opiecz 3 kromki chleba tostowego w tosterze do złotego koloru.",
  "Posmaruj kromki 1 łyżeczką masła, a potem 1 łyżką dżemu (najlepiej kaya). Złóż w kanapki i przekrój na paski.",
  "Jajka przełóż do zimnej wody na 30 sekund, potem delikatnie rozbij skorupki i wlej zawartość do miseczki.",
  "Do jajek dodaj 1 łyżeczkę sosu sojowego i szczyptę pieprzu. Podawaj tosty do maczania w jajkach, a do picia 250 ml mleka proteinowego.",
  "💡 Jajka rozbijaj ostrożnie – w środku powinny być płynne żółtka i ledwo ścięte białko."
],
"Bajgiel z indykiem, żurawiną i emmentalerem": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. Przekrój 1 bajgiel na pół i opiecz połówki przekrojem do dołu na suchej patelni 1–2 min lub w tosterze.",
  "15 g żurawiny posiekaj drobno nożem.",
  "Na dolną połówkę bajgla połóż garść rukoli, potem 120 g polędwicy z indyka, a na wierzchu plastry 40 g sera emmentaler. Posyp żurawiną.",
  "Ułóż obie połówki bajgla na blasze wyłożonej papierem do pieczenia – dolną z dodatkami, górną obok, żeby też się podgrzała.",
  "Zapiekaj 3 min, aż ser się roztopi i lekko zbrązowieje. Złóż bajgla, przekrój na pół i podawaj ciepły."
],
"Tuna melt na bajglu z cheddarem": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. Odsącz tuńczyka z puszki i rozdrobnij widelcem. 1 ogórek konserwowy posiekaj w drobną kostkę.",
  "Wymieszaj tuńczyka z 1 łyżeczką majonezu, 1 łyżką jogurtu greckiego i ogórkiem. Dopraw szczyptą pieprzu, spróbuj, czy nie trzeba soli.",
  "Przekrój 1 bajgiel na pół i ułóż połówki przekrojem do góry na blasze wyłożonej papierem do pieczenia.",
  "Rozłóż pastę z tuńczyka na obu połówkach, a na wierzchu ułóż 30 g cheddara pokrojonego w plasterki.",
  "Zapiekaj 5 min, aż ser się roztopi i zacznie się lekko rumienić. Podawaj od razu.",
  "💡 Ostudź kanapkę 1–2 min przed zjedzeniem – roztopiony ser jest bardzo gorący."
],
"Tamago sando – japońska kanapka z jajkiem": [
  "Włóż 4 jajka do garnka i zalej zimną wodą. Zagotuj, od wrzenia gotuj 10 min na średnim ogniu, żeby były ugotowane na twardo, a następnie zalej zimną wodą na 5 min.",
  "Szczypiorek posiekaj drobno. Jajka obierz i posiekaj lub rozgnieć widelcem na małe kawałki, ale nie na papkę.",
  "Wymieszaj jajka z 1 łyżeczką majonezu, 2 łyżkami jogurtu greckiego, szczyptą soli i ¼ łyżeczki pieprzu. Dodaj szczypiorek, spróbuj i w razie potrzeby dopraw.",
  "Ułóż 2 kromki chleba tostowego, na każdą nałóż grubą warstwę pasty (ok. 2 cm) i wyrównaj.",
  "Przykryj pozostałymi 2 kromkami i delikatnie dociśnij. Odkrój skórki ostrym nożem i przekrój kanapki na pół.",
  "💡 Zawiń kanapki w folię spożywczą na 10 min – łatwiej je potem przekroić."
],
"Burger śniadaniowy z indykiem i jajkiem sadzonym": [
  "120 g mięsa mielonego z indyka wymieszaj ze szczyptą soli i ¼ łyżeczki pieprzu. Uformuj płaski kotlet o średnicy większej od bułki o ok. 1 cm i grubości ok. 1,5 cm. Zrób palcem wgłębienie pośrodku.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i lekko natłuść kilkoma kroplami oleju. Smaż kotlet 4 min z każdej strony, aż będzie całkowicie przypieczony i w środku nie będzie różowy.",
  "Na ostatnią minutę smażenia połóż na kotlecie 1 plaster sera cheddar, żeby się roztopił.",
  "Obok na tej samej patelni usmaż 1 jajko sadzone, 2–3 min, aż białko się zetnie.",
  "Przekrój 1 bułkę do burgerów i opiecz przekrojem do dołu na suchej patelni 1 min. Pomidor pokrój w plasterki, garść sałaty opłucz.",
  "Na dolną część bułki połóż sałatę, pomidor, kotlet z serem i jajko. Przykryj górą i podawaj od razu.",
  "💡 Mielony indyk musi być w pełni ugotowany – przekrój kotlet nożem, w środku nie może być różowy."
],
"Wegańska pasta z tofu i kurkumy na chlebie razowym": [
  "Odsącz 200 g tofu i osusz je ręcznikiem papierowym, delikatnie odciskając wodę.",
  "W misce rozgnieć tofu widelcem na drobne grudki, jak jajko do pasty.",
  "Dodaj 30 g hummusu, 1 łyżeczkę musztardy, ½ łyżeczki kurkumy i szczyptę soli. Wymieszaj, spróbuj i dopraw szczyptą pieprzu lub dodaj więcej musztardy.",
  "Umyj 4 rzodkiewki i pokrój w cienkie plasterki. Szczypiorek posiekaj.",
  "Posmaruj 3 kromki chleba razowego grubą warstwą pasty, na wierzchu ułóż plasterki rzodkiewki i posyp szczypiorkiem.",
  "💡 Pasta w lodówce, w szczelnym pojemniku, wytrzyma 2 dni."
],
"Tosty z serkiem wiejskim, brzoskwinią i pistacjami": [
  "Opiecz 2 kromki chleba na zakwasie w tosterze lub na suchej patelni po 1–2 min z każdej strony, aż będą złote i chrupiące.",
  "Brzoskwinię umyj, przekrój, wyjmij pestkę i pokrój w cienkie cząstki. 15 g pistacji posiekaj grubo nożem.",
  "Na każdą kromkę rozłóż po 125 g serka wiejskiego (łącznie 250 g) i wyrównaj.",
  "Na serku ułóż cząstki brzoskwini, polej 1 łyżeczką miodu i posyp pistacjami. Podawaj od razu."
],
"Grzanki z pieczarkami, jajkami w koszulce i parmezanem": [
  "Oczyść 200 g pieczarek wilgotnym ręcznikiem i pokrój w plastry grubości ok. 5 mm. Natkę pietruszki posiekaj drobno, 15 g parmezanu zetrzyj na drobnej tarce.",
  "Rozgrzej 1 łyżeczkę masła na patelni na średnio-dużym ogniu. Wrzuć pieczarki i smaż 5–6 min, mieszając, aż odparuje woda i się zrumienią. Dopraw szczyptą soli i ¼ łyżeczki pieprzu.",
  "W tym czasie zagotuj w szerokim garnku ok. 1 l wody z 1 łyżką octu, zmniejsz ogień tak, żeby woda tylko lekko bulgotała. Każde z 3 jajek wbij osobno do filiżanki.",
  "Zakręć wodę łyżką, wlej delikatnie jajko na środek wiru i gotuj 3 min, aż białko się zetnie, a żółtko pozostanie płynne. Wyjmij łyżką cedzakową i osusz na ręczniku papierowym. Powtórz z pozostałymi.",
  "Opiecz 2 kromki chleba na zakwasie w tosterze do złotego koloru.",
  "Na grzankach rozłóż pieczarki, na nich jajka, posyp parmezanem, natką i szczyptą pieprzu.",
  "💡 Jajka w koszulce gotuj po jednym albo kilka naraz, ale tylko w szerokim garnku – inaczej się posklejają."
],
"Bagietka z rostbefem, serem pleśniowym i rukolą": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. Przekrój 100 g bagietki wzdłuż na pół.",
  "Posmaruj dolną część cienko musztardą (ok. 1 łyżeczka).",
  "Rozłóż na niej garść rukoli, 80 g plastrów rostbefu i 30 g sera pleśniowego pokruszonego lub pokrojonego w cienkie plasterki.",
  "Przykryj górną połową. Jeśli chcesz kanapkę na ciepło, zapiekaj 3 min, aż ser lekko się roztopi, a bagietka będzie chrupiąca.",
  "Przekrój ukośnie i podawaj od razu.",
  "💡 Na zimno kanapka jest równie smaczna – wtedy pomiń piekarnik."
],
"Strammer Max – chleb z szynką i jajkami sadzonymi": [
  "Posmaruj 2 kromki chleba masłem (łącznie 1 łyżeczka) i na każdej ułóż po 1–2 plastry szynki (łącznie 3 plastry).",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu i lekko ją natłuść kilkoma kroplami oleju.",
  "Wbij 3 jajka obok siebie i smaż 2–3 min, aż białko się zetnie, a żółtko zostanie płynne. Dopraw szczyptą soli i pieprzu.",
  "Ogórka kiszonego pokrój w cienkie plasterki. Połóż jajka sadzone na kanapkach, a obok ułóż ogórek."
],
"Wegańska kanapka TLT z tempehem, sałatą i pomidorem": [
  "Pokrój 120 g tempehu w cienkie plastry grubości ok. 4 mm.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnim ogniu. Smaż tempeh na sucho 3 min z każdej strony, aż się zrumieni. Zdejmij z ognia i skrop 1 łyżeczką sosu sojowego, przewróć plastry, żeby wchłonęły sos.",
  "Pół awokado rozgnieć widelcem ze szczyptą soli. Pomidor pokrój w cienkie plasterki, garść sałaty opłucz i osusz.",
  "Posmaruj 1 kromkę chleba razowego 30 g hummusu, drugą rozgniecionym awokado.",
  "Na kromkę z hummusem ułóż sałatę, pomidor i ciepły tempeh, przykryj drugą kromką i przekrój na pół."
],
"Gilgeori toast – koreańska kanapka z omletem": [
  "Obierz 50 g kapusty i 1 marchewkę i pokrój w bardzo cienkie paski, jak zapałki, długości ok. 3 cm.",
  "W misce roztrzep 2 jajka ze szczyptą soli, dodaj kapustę i marchewkę i wymieszaj.",
  "Rozgrzej ½ łyżeczki masła na patelni z powłoką nieprzywierającą na średnim ogniu. Wylej masę i uformuj prostokąt wielkości kromki, grubości ok. 1 cm. Smaż 2–3 min, odwróć i smaż jeszcze 2 min, aż będzie ścięty i zrumieniony.",
  "Na tej samej patelni rozpuść pozostałe ½ łyżeczki masła i opiecz 2 kromki chleba tostowego po 1–2 min z każdej strony, aż będą złote.",
  "Na jedną kromkę połóż omlet, na nim 2 plastry szynki i 1 plaster sera żółtego. Skrop ketchupem i przykryj drugą kromką.",
  "Przytrzymaj kanapkę na patelni po 30 sekund z każdej strony, żeby ser się roztopił, i przekrój na pół.",
  "💡 Im cieńsze paski warzyw, tym łatwiej omlet się trzyma."
]
});
Object.assign(KROKI_PELNE, {
"Grzanki z ricottą, pieczonymi pomidorkami i jajkami": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. 150 g pomidorków koktajlowych umyj, osusz, przekrój na pół i ułóż na blasze przekrojem do góry. Skrop 1 łyżeczką oliwy, posyp szczyptą soli i pieprzu.",
  "Piecz 12 min, aż pomidorki zmiękną, popękają i zaczną puszczać sok.",
  "W tym czasie opiecz 2 kromki chleba na zakwasie w tosterze lub na suchej patelni do złotego koloru. Bazylię opłucz i porwij na kawałki.",
  "Na patelni z powłoką nieprzywierającą, na średnim ogniu, usmaż 3 jajka sadzone na kilku kroplach oleju – 2–3 min, aż białko się zetnie, a żółtko zostanie płynne.",
  "Posmaruj grzanki 100 g ricotty, ułóż na nich pieczone pomidorki, a na wierzchu jajka.",
  "Posyp bazylią i świeżo zmielonym pieprzem, a jeśli masz, odrobiną soli w płatkach.",
  "💡 Pomidorki możesz upiec wcześniej i podgrzać w tosterze – są też dobre na zimno."
],
"Wrap omletowy z indykiem i serkiem kanapkowym": [
  "Roztrzep 3 jajka ze szczyptą soli i pieprzu. Garść rukoli opłucz i osusz.",
  "Rozgrzej dużą patelnię z powłoką nieprzywierającą na średnim ogniu i lekko natłuść kilkoma kroplami oleju. Wlej jajka i rozprowadź w cienką warstwę. Smaż 1–2 min, aż spód zacznie się ścinać, a wierzch będzie jeszcze lekko wilgotny.",
  "Połóż na jajkach 1 tortillę pełnoziarnistą i lekko dociśnij łopatką. Po 1 min odwróć całość tortillą do dołu, żeby omlet przykleił się do placka, i smaż 1 min, aż będzie rumiany.",
  "Przełóż wrap omletem do góry na deskę. Posmaruj go 30 g serka kanapkowego, ułóż 60 g polędwicy z indyka i rukolę.",
  "Zwiń ciasno w rulon, ostrym nożem przekrój ukośnie na pół i podawaj od razu."
],
"Tacos z jajkiem i ziemniakami po meksykańsku": [
  "Ziemniaki (100 g) obierz i pokrój w drobną kostkę ok. 0,5 cm. Pół małej cebuli obierz i posiekaj drobno.",
  "Rozgrzej 1 łyżeczkę oleju na patelni z powłoką nieprzywierającą na średnim ogniu. Wrzuć ziemniaki z cebulą, dopraw szczyptą soli, przykryj i smaż 8 min, mieszając co 2 min, aż ziemniaki będą miękkie i lekko zrumienione.",
  "Roztrzep 3 jajka ze szczyptą soli i pieprzu. Wlej na ziemniaki i mieszaj łopatką 2–3 min na małym ogniu, aż jajka się zetną, ale będą jeszcze delikatne.",
  "Podgrzej 2 tortille na suchej patelni po 20–30 sekund z każdej strony, aż będą miękkie i elastyczne. Kilka gałązek kolendry posiekaj.",
  "Na tortille nałóż farsz jajeczno-ziemniaczany, dodaj po łyżce salsy (łącznie 50 g) i posiekaną kolendrę. Zwiń lub złóż na pół i podawaj od razu."
],
"Chilaquiles z salsą i jajkami sadzonymi": [
  "Odsącz 80 g czarnej fasoli z zalewy, przepłucz pod zimną wodą i podgrzewaj w małym rondelku na małym ogniu 3–4 min, z 2 łyżkami wody i szczyptą soli. Kolendrę posiekaj.",
  "Na dużej patelni podgrzej 150 g salsy na średnim ogniu 2 min, aż zacznie bulgotać.",
  "Wsyp 50 g nachosów, delikatnie wymieszaj, żeby się oblepiły salsą, i smaż 1 min, aż lekko zmiękną, ale wciąż będą miały chrupiące brzegi. Zdejmij z ognia.",
  "Na drugiej patelni z kilkoma kroplami oleju usmaż 3 jajka sadzone na średnim ogniu, 2–3 min, aż białko się zetnie, a żółtko zostanie płynne.",
  "Wyłóż nachosy na talerz, dodaj fasolę, połóż jajka, posyp 30 g pokruszonej fety i kolendrą. Podawaj od razu, póki chipsy nie rozmiękną."
],
"Molletes – meksykańskie bułki z fasolą, serem i jajkiem": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. 120 g czerwonej fasoli (z puszki, odsączonej) rozgnieć widelcem z ¼ łyżeczki kuminu i szczyptą soli na grubą pastę.",
  "Przekrój 1 bułkę na pół i ułóż połówki na blasze przekrojem do góry. Posmaruj każdą grubo pastą z fasoli.",
  "Posyp 30 g startego sera cheddar i zapiekaj 5 min, aż ser się roztopi i zacznie lekko rumienić.",
  "W tym czasie na patelni z kilkoma kroplami oleju, na średnim ogniu, usmaż 2 jajka sadzone, 2–3 min, aż białko się zetnie.",
  "Połóż jajka na zapieczonych połówkach bułki i polej 50 g salsy. Podawaj od razu.",
  "💡 Do tego dania najlepiej pasuje biała, chrupiąca bułka."
],
"Grecki talerz śniadaniowy z jajkami, fetą i oliwkami": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min na średnim ogniu, następnie zalej zimną wodą na 3 min.",
  "W tym czasie pokrój pomidora w ćwiartki, a pół ogórka w półplasterki. Ułóż warzywa na talerzu, skrop 1 łyżeczką oliwy i posyp szczyptą soli i oregano.",
  "Obierz jajka i przekrój je na pół. 50 g fety pokrój w kostkę lub pokrusz.",
  "Podgrzej 1 pitę w tosterze lub na suchej patelni po 30 sekund z każdej strony, aż będzie ciepła i miękka.",
  "Na talerzu ułóż warzywa, jajka, fetę, 30 g oliwek i ciepłą pitę. Posyp odrobiną oregano."
],
"Migas – hiszpańska patelnia z chleba, kiełbasy i jajek": [
  "100 g czerstwego chleba pokrój w kostkę ok. 1 cm, skrop 2 łyżkami wody i odstaw na 5 min, żeby lekko zmiękł.",
  "60 g kiełbasy pokrój w półplasterki, pół papryki w drobną kostkę. Ząbek czosnku obierz i posiekaj drobno.",
  "Rozgrzej 1 łyżeczkę oliwy na patelni na średnim ogniu. Wrzuć kiełbasę i smaż 3 min, aż się zrumieni. Dodaj paprykę i czosnek i smaż 3 min, aż papryka zmięknie.",
  "Dodaj chleb i smaż 5–6 min, mieszając, aż kostki się zrumienią i będą chrupiące. Dopraw szczyptą soli i pieprzu.",
  "Zrób w środku wolne miejsce, wbij 3 jajka i mieszaj z resztą składników 2 min, aż się zetną.",
  "Podawaj od razu, prosto z patelni.",
  "💡 Im bardziej czerstwy chleb, tym lepiej – świeży będzie się rozpadać."
],
"Pan con tomate z szynką dojrzewającą i jajkiem": [
  "Przekrój 100 g bagietki wzdłuż na pół i opiecz na suchej patelni lub w tosterze 2 min, aż będzie chrupiąca.",
  "Ząbek czosnku obierz i natrzyj nim ciepłe, chrupiące kromki. Pomidor zetrzyj na tarce o grubych oczkach – skórkę wyrzuć. Posól startą miazgę szczyptą soli.",
  "Rozsmaruj pomidora na bagietce i skrop 1 łyżeczką oliwy.",
  "Na patelni z kilkoma kroplami oleju, na średnim ogniu, usmaż 2 jajka sadzone, 2–3 min, aż białko się zetnie.",
  "Ułóż na bagietce 40 g szynki dojrzewającej, a obok jajka sadzone. Dopraw szczyptą pieprzu i podawaj od razu."
],
"Ful medames – egipski bób z jajkami i pitą": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min, zalej zimną wodą na 3 min i obierz.",
  "W drugim garnku zagotuj osoloną wodę, wsyp 200 g bobu i gotuj 5–8 min, aż będzie miękki. Odcedź i obierz ze skórek – po lekkim ostudzeniu zsuwają się łatwo.",
  "Połowę bobu rozgnieć widelcem z 1 łyżeczką oliwy, ½ łyżeczki kuminu, sokiem z ½ cytryny i szczyptą soli. Dodaj resztę bobu w całości i wymieszaj.",
  "Pomidor pokrój w kostkę, natkę pietruszki posiekaj. Podgrzej 1 pitę w tosterze po 30 sekund z każdej strony.",
  "Przełóż bób do miski, obok połóż jajka przekrojone na pół i pomidora, a całość posyp natką. Podawaj z ciepłą pitą.",
  "💡 Jeśli masz bób mrożony, gotuj go zgodnie z opakowaniem, zwykle 4–5 min."
],
"Labneh ze skyru z jajkami, oliwą i pitą": [
  "Włóż 2 jajka do wrzącej wody i gotuj 6 min na średnim ogniu, żeby żółtko było miękkie. Zalej zimną wodą na 2 min i obierz.",
  "W misce wymieszaj 200 g skyru ze szczyptą soli. Rozsmaruj na talerzu łyżką, tworząc w środku wgłębienie, i skrop 1 łyżeczką oliwy.",
  "Pół ogórka i pomidor pokrój w kostkę ok. 1 cm. 20 g oliwek przekrój na pół, kilka listków mięty posiekaj.",
  "Podgrzej 1 pitę w tosterze lub na suchej patelni po 30 sekund z każdej strony.",
  "Na labneh ułóż jajka przekrojone na pół, warzywa, oliwki i miętę. Podawaj z ciepłą pitą."
],
"Msabbaha – ciepła ciecierzyca z hummusem i jajkami": [
  "Włóż 3 jajka do wrzącej wody i gotuj 6 min, aby żółtko było miękkie. Zalej zimną wodą na 2 min i obierz.",
  "W rondelku podgrzej 100 g odsączonej ciecierzycy z 3 łyżkami wody, ½ łyżeczki kuminu i sokiem z ½ cytryny. Gotuj na małym ogniu 4 min, aż ciecierzyca będzie ciepła i miękka. Dopraw szczyptą soli.",
  "Rozsmaruj 60 g hummusu na talerzu łyżką, tworząc w środku wgłębienie.",
  "Wyłóż ciepłą ciecierzycę na hummus razem z odrobiną sosu z rondelka.",
  "Połóż jajka przekrojone na pół i posyp posiekaną natką pietruszki. Podgrzej 1 pitę w tosterze po 30 sekund z każdej strony i podawaj obok.",
  "💡 Hummus lepiej smakuje w temperaturze pokojowej – wyjmij go z lodówki ok. 15 min wcześniej."
],
"Kuku sabzi – irański omlet z ziołami i orzechami": [
  "Natkę pietruszki, koperek, kolendrę i szczypiorek umyj, bardzo dokładnie osusz i posiekaj drobno – w sumie powinna wyjść duża garść (ok. 1 szklanka). 15 g orzechów włoskich posiekaj drobno.",
  "W misce roztrzep 4 jajka ze szczyptą soli i ¼ łyżeczki pieprzu. Dodaj zioła i orzechy, wymieszaj.",
  "Rozgrzej małą patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją kilkoma kroplami oleju. Wlej masę jajeczną i wyrównaj.",
  "Zmniejsz ogień do małego, przykryj i smaż 8–10 min, aż omlet będzie ścięty, a wierzch nie będzie już płynny. W razie potrzeby odwróć omlet na drugą stronę za pomocą talerza i smaż jeszcze 2 min.",
  "Pokrój w kliny. Podawaj ze 150 g jogurtu naturalnego i ciepłą pitą (1 szt.), podgrzaną w tosterze.",
  "💡 Zimny kuku jest równie dobry – można go zabrać do pracy w pudełku."
],
"Burek ze szpinakiem i twarogiem z kefirem": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół (lub 180°C z termoobiegiem). Wyjmij 80 g ciasta francuskiego z lodówki, żeby się rozmroziło. Blachę wyłóż papierem do pieczenia.",
  "Na patelni z kilkoma kroplami oleju, na średnim ogniu, smaż 100 g szpinaku 2–3 min, aż zwiędnie. Odciśnij na sitku z nadmiaru wody i posiekaj.",
  "Wymieszaj szpinak ze 100 g twarogu, połową roztrzepanego jajka, szczyptą soli i szczyptą pieprzu.",
  "Rozwałkuj ciasto na prostokąt. Wyłóż farsz wzdłuż dłuższego brzegu, zwiń ciasto w ciasny rulon i połóż łączeniem do dołu na blasze.",
  "Posmaruj rulon resztą roztrzepanego jajka i piecz 20 min, aż ciasto będzie wyrośnięte i złotobrązowe.",
  "Poczekaj 5 min, pokrój na kawałki i podawaj z 300 ml kefiru.",
  "💡 Szpinak musi być dobrze odciśnięty – inaczej ciasto zmięknie od środka."
],
"Proja – serbski chlebek kukurydziany z serem": [
  "Rozgrzej piekarnik do 190°C, tryb góra-dół. Małą foremkę (ok. 15 cm) natłuść odrobiną oleju.",
  "W misce wymieszaj 60 g kaszy kukurydzianej z 2 jajkami, 100 g jogurtu naturalnego, 1 łyżeczką oleju, 1 łyżeczką proszku do pieczenia i szczyptą soli. Odstaw na 5 min – kasza napęcznieje.",
  "100 g twarogu pokrusz palcami i wmieszaj do masy.",
  "Przełóż masę do foremki i wyrównaj wierzch łyżką.",
  "Piecz 25 min na środkowej półce, aż wierzch się zrumieni, a wykałaczka wbita w środek będzie sucha.",
  "Pomidor pokrój w plastry. Wyjmij chlebek, ostudź 5 min i podawaj na ciepło z pomidorem."
],
"Chaczapuri adżarskie z jajkiem": [
  "Rozgrzej piekarnik do 220°C, tryb góra-dół. Blachę wyłóż papierem do pieczenia.",
  "Połóż pół spodu do pizzy na papierze. Zwiń boki ok. 2 cm do środka i dociśnij, tworząc łódeczkę z wysokimi brzegami.",
  "Zetrzyj 80 g mozzarelli i wymieszaj z 20 g pokruszonej fety. Wypełnij łódeczkę serem, zostawiając brzegi wolne.",
  "Piecz 12 min, aż ser się roztopi, a brzegi się zrumienią.",
  "Wyjmij blachę, zrób łyżką dołek w środku sera i wbij 1 jajko. Włóż z powrotem na 4 min, aż białko się zetnie, a żółtko pozostanie płynne.",
  "Posyp szczyptą pieprzu i podawaj od razu – przed jedzeniem wymieszaj żółtko z serem, a brzegiem ciasta zbieraj nadzienie.",
  "💡 Jeśli wolisz żółtko mocniej ścięte, piecz jeszcze 1–2 min dłużej."
],
"Congee – kleik ryżowy z kurczakiem i jajkiem": [
  "Przepłucz 60 g ryżu na sitku pod zimną wodą. Kawałek imbiru (ok. 2 cm) obierz i pokrój w cienkie plasterki. Szczypiorek posiekaj.",
  "W garnku zagotuj 500 ml bulionu. Wsyp ryż i dodaj imbir. Zmniejsz ogień do małego i gotuj 30 min, często mieszając, aż ryż się rozpadnie i powstanie gęsty kleik. Jeśli zrobi się za gęsto, dolej 50–100 ml wody.",
  "W tym czasie pokrój 150 g piersi z kurczaka w cienkie paski grubości ok. 0,5 cm.",
  "Gdy ryż jest już rozgotowany, wrzuć kurczaka i gotuj 5 min, aż mięso będzie całkowicie białe i ugotowane w środku.",
  "W międzyczasie ugotuj 1 jajko we wrzącej wodzie przez 6 min, żeby było na miękko, zalej zimną wodą i obierz.",
  "Przelej congee do miski, na wierzchu połóż jajko przekrojone na pół, polej 1 łyżeczką sosu sojowego i posyp szczypiorkiem.",
  "💡 Congee gęstnieje po ostygnięciu – przed odgrzaniem dolej odrobinę wody."
],
"Japońskie śniadanie z łososiem, ryżem i zupą miso": [
  "Przepłucz 60 g ryżu i ugotuj go w 120 ml wody pod przykryciem na małym ogniu 12–15 min, aż woda zostanie wchłonięta. Odstaw pod przykryciem na 5 min.",
  "Włóż 1 jajko do wrzącej wody na 6 min, zalej zimną wodą i obierz. Pół ogórka pokrój w cienkie plasterki, 50 g tofu w kostkę 1,5 cm.",
  "Rozgrzej patelnię z powłoką nieprzywierającą na średnio-dużym ogniu z kilkoma kroplami oleju. Połóż 120 g łososia skórą do dołu i smaż 6–7 min, aż skóra będzie chrupiąca, a ryba ścięta w całości i łatwo rozdzielająca się widelcem. Dopraw szczyptą soli.",
  "Zagotuj 250 ml wody. W kubku rozpuść 1 łyżkę pasty miso w odrobinie wody, wlej do reszty i dodaj tofu. Po dodaniu miso zupy nie gotuj – tylko podgrzewaj 1 min.",
  "Na talerzu ułóż ryż, łososia, jajko przekrojone na pół i ogórka. Obok podaj zupę miso."
],
"Tamagoyaki – japoński zwijany omlet z edamame": [
  "Przepłucz 50 g ryżu i ugotuj w 100 ml wody pod przykryciem na małym ogniu 12–15 min. Odstaw na 5 min. 100 g edamame wrzuć na 3 min do wrzątku z solą i odcedź.",
  "W misce roztrzep 4 jajka z 1 łyżeczką sosu sojowego i 1 łyżeczką miodu, ale nie na pianę.",
  "Rozgrzej małą patelnię na średnim ogniu i wysmaruj ją 1 łyżeczką oleju nałożoną na ręcznik papierowy. Wlej ok. ⅓ masy tak, aby cienko pokryła dno.",
  "Gdy omlet jest ścięty od spodu, ale górą jeszcze lekko wilgotny (ok. 1 min), zwiń go łopatką w rulon do jednego brzegu patelni.",
  "Wlej kolejną porcję masy, unosząc rulon, żeby podpłynęła pod spód. Gdy się zetnie, zwiń ponownie. Powtórz z ostatnią porcją.",
  "Przełóż tamagoyaki na deskę, odstaw na 1 min i pokrój w plastry grubości 2 cm. Podawaj z ryżem i edamame.",
  "💡 Jeśli omlet się rwie, zmniejsz ogień – zbyt gorąca patelnia ścina jajko za szybko."
],
"Tajski omlet kai jeow z krewetkami i ryżem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody pod przykryciem na małym ogniu 12–15 min. Odstaw na 5 min.",
  "100 g krewetek (obranych) osusz i pokrój na kawałki ok. 1 cm. Szczypiorek posiekaj.",
  "W misce roztrzep 3 jajka z 1 łyżeczką sosu rybnego (nie dosalaj) i krewetkami.",
  "Rozgrzej 1 łyżkę oleju na patelni na dużym ogniu, aż zacznie lekko dymić. Wlej masę, poczekaj, aż się napuszy i zetnie – 1–2 min, aż brzegi staną się chrupiące.",
  "Zmniejsz ogień do średniego, odwróć omlet na drugą stronę (pomoże talerz) i smaż 1–2 min, aż krewetki będą różowe, a jajko całkowicie ścięte.",
  "Wyłóż omlet na ryż i posyp szczypiorkiem.",
  "💡 Prawdziwy kai jeow ma chrupiące brzegi i puszysty środek – olej musi być naprawdę gorący."
],
"Banh mi z jajkiem sadzonym i pasztetem": [
  "Marchewkę obierz i pokrój w cienkie słupki długości ok. 5 cm, pół ogórka pokrój tak samo. Włóż do miseczki, skrop 1 łyżką octu, dodaj szczyptę soli i odstaw na 10 min, żeby lekko zmiękły.",
  "Przekrój 100 g bagietki wzdłuż i opiecz na suchej patelni lub w tosterze 1–2 min, aż będzie lekko zrumieniona i chrupiąca.",
  "Posmaruj dolną połówkę 30 g pasztetu i połóż na niej 2 plastry szynki.",
  "Na patelni z kilkoma kroplami oleju, na średnim ogniu, usmaż 2 jajka sadzone, 2–3 min, aż białko się zetnie. Dopraw szczyptą soli.",
  "Na szynce ułóż odsączone warzywa, kilka gałązek kolendry i jajka. Skrop odrobiną srirachy, przykryj górną połówką i podawaj od razu.",
  "💡 Sriracha jest ostra – zacznij od ¼ łyżeczki."
],
"Poha – indyjskie płatki ryżowe z groszkiem i jajkiem": [
  "Przepłucz 70 g płatków ryżowych na sitku pod zimną wodą przez 20 sekund i odstaw na 5 min, żeby zmiękły. Małą cebulę obierz i posiekaj w drobną kostkę.",
  "Rozgrzej patelnię z kilkoma kroplami oleju na średnim ogniu. Wsyp 20 g orzeszków ziemnych i smaż 1–2 min, aż lekko zbrązowieją. Wyjmij je na talerz.",
  "Na tej samej patelni podsmaż cebulę 3 min, aż się zeszkli. Dodaj ½ łyżeczki kurkumy i 60 g groszku, smaż 2 min.",
  "Dodaj płatki ryżowe i szczyptę soli, delikatnie mieszaj 2–3 min, aż płatki się podgrzeją i przyjmą żółty kolor. Wsyp orzeszki.",
  "Przesuń poha na bok, wbij 2 jajka i smaż 2–3 min, aż białko się zetnie, a żółtko pozostanie płynne.",
  "Podawaj z 150 g jogurtu naturalnego."
],
"Wytrawna owsianka po azjatycku z tofu i jajkiem": [
  "Kawałek imbiru (ok. 1 cm) obierz i zetrzyj na drobnej tarce. Szczypiorek posiekaj. 100 g tofu pokrój w kostkę ok. 1,5 cm i osusz ręcznikiem papierowym.",
  "W rondelku zagotuj 300 ml bulionu, wsyp 60 g płatków owsianych i dodaj imbir. Gotuj 4–5 min na małym ogniu, często mieszając, aż owsianka zgęstnieje.",
  "W tym czasie smaż tofu na suchej patelni z powłoką nieprzywierającą 5 min na średnim ogniu, przewracając, aż kostki się zrumienią ze wszystkich stron.",
  "Włóż 2 jajka do wrzącej wody na 6 min, zalej zimną wodą i obierz.",
  "Przelej owsiankę do miski, połóż tofu i jajka przekrojone na pół, polej 1 łyżeczką sosu sojowego i posyp 1 łyżeczką sezamu oraz szczypiorkiem.",
  "💡 Jeśli bulion jest słony, nie dosalaj owsianki."
],
"Jianbing – chiński naleśnik z jajkiem i szczypiorkiem": [
  "W misce wymieszaj 50 g mąki pszennej z 80 ml wody i szczyptą soli na rzadkie, gładkie ciasto bez grudek. Szczypiorek posiekaj drobno.",
  "Rozgrzej dużą patelnię z powłoką nieprzywierającą na średnim ogniu i natłuść ją 1 łyżeczką oleju. Wylej ciasto i szybko rozprowadź cienką warstwą okrężnymi ruchami patelni.",
  "Smaż 1–2 min, aż ciasto zacznie się ścinać. Wbij na wierzch 3 jajka, rozprowadź łopatką po całej powierzchni i posyp szczypiorkiem.",
  "Smaż 1–2 min, aż jajko się zetnie. Odwróć naleśnik jajkiem do dołu i smaż 30 sekund.",
  "Posmaruj ciasto 1 łyżką sosu hoisin, ułóż 3 plastry szynki na środku i złóż boki naleśnika w kopertę.",
  "Podawaj od razu, przekrojony na pół.",
  "💡 Ciasto rozprowadzaj szybko, póki patelnia jest gorąca – inaczej naleśnik będzie gruby."
],
"Gyeran-bbang – koreańskie bułeczki z całym jajkiem": [
  "Rozgrzej piekarnik do 190°C, tryb góra-dół. Natłuść 3 foremki do muffinek olejem lub wyłóż je papilotkami.",
  "W misce wymieszaj 60 g mąki pszennej, 1 łyżeczkę cukru i szczyptę proszku do pieczenia. Dodaj 100 ml mleka i 1 jajko i wymieszaj do gładkości.",
  "Rozlej ciasto równo do 3 foremek, napełniając je do ⅓ wysokości.",
  "2 plastry szynki pokrój na drobne kawałki i rozłóż na cieście w foremkach. Na szynce wbij po jednym całym jajku (3 jajka).",
  "Posyp 15 g startego sera żółtego i piecz 15 min, aż ciasto się zarumieni, a białko ścięte. Żółtko może zostać lekko miękkie.",
  "Ostudź 3 min w foremkach, wyjmij nożem i podawaj ciepłe.",
  "💡 Jeśli wolisz mocno ścięte żółtko, piecz 18–20 min."
],
"Szwedzkie śniadanie z makrelą, jajkiem i zsiadłym mlekiem": [
  "Włóż 2 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min, zalej zimną wodą na 3 min i obierz. Pokrój w plastry grubości ok. 5 mm.",
  "80 g makreli wędzonej oczyść ze skóry i ości, rozdrobnij widelcem na kawałki. Sprawdź palcami, czy nie została drobna ość.",
  "Pół ogórka pokrój w cienkie plasterki, koperek posiekaj drobno.",
  "Na 4 kromkach pieczywa chrupkiego ułóż makrelę, plastry jajka i ogórka. Posyp koperkiem i szczyptą pieprzu.",
  "Podawaj ze szklanką (250 ml) zsiadłego mleka."
],
"Kedgeree – ryż curry z łososiem i jajkiem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody pod przykryciem na małym ogniu 12–15 min. Odstaw na 5 min. 2 jajka ugotuj w osobnym garnku na twardo – 9 min od zagotowania, zalej zimną wodą i obierz.",
  "100 g łososia posól i ugotuj w ok. 60 ml wody pod przykryciem na małym ogniu 6–8 min, aż ryba będzie ścięta i łatwo rozdzieli się widelcem. Odcedź, usuń skórę i ości, rozdrobnij na płatki.",
  "50 g groszku wrzuć na 2 min do wrzątku i odcedź.",
  "W szerokiej patelni lub rondlu rozpuść 1 łyżeczkę masła na średnim ogniu. Dodaj 1 łyżeczkę curry i smaż 30 sekund, mieszając.",
  "Dodaj ryż, groszek i łososia, delikatnie wymieszaj i podgrzewaj 2 min. Dopraw solą i pieprzem.",
  "Przełóż na talerz, ozdób ćwiartkami jajek i posiekaną natką pietruszki.",
  "💡 Danie jest dobre także na zimno, np. do pudełka."
],
"Zupa mleczna z lanymi kluskami na mleku proteinowym": [
  "W misce wymieszaj 40 g mąki pszennej z 2 jajkami i szczyptą soli na rzadkie, gładkie ciasto bez grudek.",
  "Zagotuj w garnku 400 ml mleka proteinowego na małym ogniu. Mieszaj, żeby się nie przypaliło ani nie wykipiało – mleko z białkiem łatwo się przypala.",
  "Gdy mleko lekko zawrze, wlewaj ciasto cienką strużką, ciągle mieszając widelcem, żeby powstały małe kluseczki.",
  "Gotuj 2 min na małym ogniu, aż kluski wypłyną i się zetną.",
  "Przelej do miseczki, dodaj 1 łyżeczkę miodu i posyp cynamonem. Podawaj od razu.",
  "💡 Jeśli chcesz mniej słodko, miód wmieszaj dopiero w miseczce."
],
"Hash ziemniaczany z wołowiną i jajkami sadzonymi": [
  "Obierz 200 g ziemniaków i pokrój w drobną kostkę ok. 1 cm. Cebulę obierz i posiekaj, natkę pietruszki posiekaj.",
  "Rozgrzej 1 łyżeczkę oleju na dużej patelni na średnim ogniu. Wsyp ziemniaki, dopraw szczyptą soli, przykryj i smaż 10 min, mieszając co 3 min, aż będą prawie miękkie.",
  "Odkryj, dodaj cebulę i 100 g mielonej wołowiny. Smaż 6–7 min, rozdrabniając mięso łopatką, aż będzie całkowicie ugotowane, bez różowych kawałków, a ziemniaki się zrumienią. Dopraw ¼ łyżeczki pieprzu.",
  "Zrób w hashu dwa dołki, wbij w nie 2 jajka, dopraw szczyptą soli i przykryj. Smaż 4–5 min na małym ogniu, aż białko się zetnie, a żółtko zostanie płynne.",
  "Posyp natką pietruszki i podawaj prosto z patelni."
],
"Gofry z chrupiącym kurczakiem i syropem klonowym": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. Blachę wyłóż papierem do pieczenia i skrop 1 łyżeczką oleju.",
  "120 g piersi z kurczaka pokrój w paski szerokości ok. 2 cm. Dopraw szczyptą soli i pieprzu.",
  "20 g płatków kukurydzianych pokrusz w dłoniach na drobne okruchy. Na jednym talerzu roztrzep 1 jajko, na drugim rozłóż płatki.",
  "Obtaczaj paski kurczaka najpierw w jajku, potem w płatkach, dociskając. Ułóż na blasze w jednej warstwie.",
  "Piecz 15 min, odwracając w połowie, aż panierka będzie chrupiąca i złota, a mięso białe w środku, bez różowych miejsc.",
  "Podgrzej 2 gofry w tosterze 1–2 min. Połóż na nich kurczaka i polej 1 łyżką syropu klonowego.",
  "💡 Chrupiący kurczak jest najlepszy od razu – po kilku minutach panierka mięknie."
],
"Stek z jajkami sadzonymi i pieczonymi ziemniakami": [
  "Rozgrzej piekarnik do 210°C, tryb góra-dół. 150 g ziemniaków umyj i pokrój w ćwiartki, wymieszaj z 1 łyżeczką oliwy, szczyptą soli i ½ łyżeczki posiekanego rozmarynu. Rozłóż na blasze w jednej warstwie.",
  "Piecz 25 min, przewracając w połowie, aż ziemniaki będą złote i miękkie.",
  "10 min przed końcem pieczenia wyjmij 150 g steku z lodówki, osusz ręcznikiem papierowym, posól z obu stron i dopraw pieprzem.",
  "Rozgrzej patelnię (najlepiej żeliwną) na dużym ogniu do mocnego rozgrzania. Połóż stek i smaż 2–3 min z każdej strony, jeśli ma grubość ok. 2 cm, na średnio wysmażony. Przełóż na talerz i przykryj folią na 3 min.",
  "W tym czasie na tej samej patelni, na średnim ogniu, usmaż 2 jajka sadzone, 2–3 min, aż białko się zetnie.",
  "Stek pokrój w cienkie plastry w poprzek włókien i podaj z ziemniakami i jajkami."
]
});
Object.assign(KROKI_PELNE, {
"Kopytka z patelni z jajkami sadzonymi i kefirem": [
  "Rozgrzej 1 łyżeczkę masła na dużej patelni na średnim ogniu. Wsyp 200 g kopytek (świeżych lub z opakowania) i smaż 6–7 min, od czasu do czasu przewracając, aż będą złote i lekko chrupiące z zewnątrz.",
  "Dopraw kopytka szczyptą soli i pieprzu. Szczypiorek umyj i posiekaj.",
  "Zsuń kopytka na jedną stronę patelni. Na wolnym miejscu wbij 3 jajka i smaż 2–3 min, aż białko się zetnie, a żółtko zostanie płynne. W razie potrzeby dodaj kilka kropel oleju.",
  "Przełóż kopytka i jajka na talerz, posyp szczypiorkiem i podawaj ze 150 ml kefiru w szklance obok.",
  "💡 Kopytka z poprzedniego dnia smażą się jeszcze lepiej niż świeże – są bardziej jędrne."
],
"Jajka po florencku ze szpinakiem i sosem holenderskim": [
  "Rozpuść 20 g masła w małym rondelku na małym ogniu i odstaw, żeby lekko przestygło (powinno być ciepłe, nie gorące). Zagotuj w garnku ok. 5 cm wody i zmniejsz ogień, żeby woda tylko delikatnie bulgotała.",
  "Do miski, którą możesz postawić nad garnkiem tak, żeby nie dotykała wody, włóż 1 żółtko i 1 łyżeczkę soku z cytryny. Ubijaj trzepaczką nad parą 1–2 min, aż masa zgęstnieje i zblednie. Zdejmij z pary.",
  "Wlewaj masło cienką strużką, ciągle ubijając, aż powstanie gęsty, kremowy sos. Dopraw szczyptą soli, szczyptą pieprzu i kilkoma kroplami soku z cytryny. Odstaw w ciepłe miejsce.",
  "100 g szpinaku podsmaż na patelni z kilkoma kroplami oleju przez 2 min, aż zwiędnie. Odciśnij i dopraw szczyptą soli.",
  "Do wody w garnku dodaj 1 łyżkę octu. Wbijaj po kolei 2 jajka, każde osobno z filiżanki, do lekko wirującej wody i gotuj 3 min, aż białko się zetnie, a żółtko pozostanie płynne. Wyjmij łyżką cedzakową i osusz na ręczniku papierowym.",
  "Przekrój 1 bułkę i opiecz w tosterze. Na połówkach ułóż szpinak i jajka i polej sosem holenderskim. Podawaj od razu.",
  "💡 Jeśli sos się zważy, wlej do niego łyżkę zimnej wody i energicznie ubij."
],
"Babeczki quiche z boczkiem i serem": [
  "Rozgrzej piekarnik do 190°C, tryb góra-dół. Natłuść 4 foremki do muffinek.",
  "Rozwałkuj 50 g ciasta francuskiego cienko i pokrój na 4 kwadraty ok. 8 × 8 cm. Wyłóż nimi foremki, dociskając do dna i ścianek.",
  "30 g boczku pokrój w drobną kostkę i podsmaż na suchej patelni 4 min na średnim ogniu, aż się zrumieni. Rozłóż w foremkach.",
  "W miseczce roztrzep 3 jajka z 30 ml mleka, szczyptą soli i szczyptą pieprzu. Zalej nimi boczek, napełniając foremki do ⅔ wysokości.",
  "Posyp 30 g startego sera żółtego i piecz 20 min, aż masa jajeczna się zetnie, a ciasto będzie złote.",
  "Ostudź w foremkach 5 min, wyjmij nożem i podawaj ciepłe.",
  "💡 W lodówce wytrzymują 2 dni – odgrzej je 5 min w piekarniku nagrzanym do 170°C."
],
"Jajka po szkocku z kurczaka pieczone w piekarniku": [
  "Rozgrzej piekarnik do 200°C, tryb góra-dół. Blachę wyłóż papierem do pieczenia.",
  "Włóż 2 jajka do wrzącej wody i gotuj 6 min, aby żółtko było miękkie. Zalej zimną wodą na 3 min i ostrożnie obierz.",
  "150 g mięsa mielonego z kurczaka wymieszaj z ½ łyżeczki soli i ¼ łyżeczki pieprzu. Podziel na 2 części i spłaszcz każdą na dłoni na krążek grubości ok. 0,5 cm.",
  "Oblep każde jajko mięsem, zamykając je szczelnie, bez szpar. Mokrymi dłońmi wygładź powierzchnię.",
  "Trzecie jajko roztrzep na talerzu, a 20 g bułki tartej wsyp na drugi talerz. Obtocz jajka najpierw w roztrzepanym jajku, a potem w bułce tartej.",
  "Ułóż na blasze i piecz 20 min, przewracając w połowie, aż panierka będzie złota, a mięso całkowicie ugotowane, bez różowych miejsc.",
  "Podawaj ciepłe, przekrojone na pół, z kromką chleba żytniego i musztardą (ok. 1 łyżeczka).",
  "💡 Jajka po szkocku są dobre także na zimno – w lodówce wytrzymają do 2 dni."
],
"Shrimp and grits – kasza kukurydziana z krewetkami": [
  "Zagotuj 300 ml mleka w garnku na średnim ogniu, uważając, żeby nie wykipiało. Zmniejsz ogień i wsyp 60 g kaszy kukurydzianej cienką strużką, ciągle mieszając.",
  "Gotuj 5–7 min, mieszając, aż kasza będzie gęsta i kremowa. Dopraw szczyptą soli.",
  "Zdejmij z ognia i wmieszaj 20 g startego sera cheddar, aż się rozpuści.",
  "Ząbek czosnku obierz i posiekaj drobno. Szczypiorek posiekaj. 150 g obranych krewetek osusz ręcznikiem papierowym.",
  "Rozgrzej 1 łyżeczkę masła na patelni na średnio-dużym ogniu. Dodaj czosnek i smaż 30 sekund, wrzuć krewetki i smaż 3 min, przewracając, aż będą różowe i całkowicie ścięte. Dopraw szczyptą soli i pieprzu.",
  "Nałóż kaszę do miseczki, na wierzch połóż krewetki i posyp szczypiorkiem.",
  "💡 Jeśli kasza zgęstnieje, dolej 2–3 łyżki mleka i rozmieszaj."
],
"Loco moco – hawajski ryż z kotletem i jajkiem": [
  "Przepłucz 60 g ryżu i ugotuj w 120 ml wody pod przykryciem na małym ogniu 12–15 min. Odstaw na 5 min. 100 g pieczarek pokrój w plasterki, szczypiorek posiekaj.",
  "Rozgrzej patelnię na średnim ogniu. Usmaż 1 burgera wołowego po 4 min z każdej strony, aż będzie całkowicie przypieczony i w środku nie będzie różowy. Przełóż na talerz i przykryj.",
  "Na tym samym tłuszczu podsmaż pieczarki 4–5 min na średnim ogniu, aż odparuje woda i się zrumienią. Dodaj 1 łyżeczkę sosu sojowego i smaż jeszcze 1 min.",
  "Na osobnej patelni z kilkoma kroplami oleju usmaż 2 jajka sadzone, 2–3 min, aż białko się zetnie.",
  "Na talerzu ułóż ryż, na nim kotlet, pieczarki i jajka. Posyp szczypiorkiem."
],
"Buck rarebit – grzanki serowe z jajkiem w koszulce": [
  "Rozgrzej piekarnik na funkcję grill (lub do 220°C, góra-dół). 50 g sera cheddar zetrzyj na tarce.",
  "W małym rondelku rozpuść 1 łyżeczkę masła na małym ogniu. Dodaj 50 ml mleka, cheddar i 1 łyżeczkę musztardy. Mieszaj 2–3 min, aż ser się roztopi, a sos będzie gładki. Nie doprowadzaj do wrzenia, żeby się nie zważył.",
  "Zagotuj garnek wody z 1 łyżką octu i zmniejsz ogień do lekkiego bulgotania. Wbijaj po jednym 2 jajka i gotuj 3 min, aż białko się zetnie, a żółtko pozostanie płynne. Wyjmij łyżką cedzakową.",
  "W tym czasie opiecz 2 kromki chleba w tosterze, ułóż je na blasze, połóż na każdej po 1 plastrze szynki i polej sosem serowym.",
  "Zapiekaj pod grillem 3 min, aż sos zacznie się rumienić i bulgotać.",
  "Na wierzchu ułóż jajka w koszulce i dopraw pieprzem. Podawaj od razu."
],
"Omlet z kubka w mikrofali z szynką i serem": [
  "Pokrój 2 plastry szynki w drobną kostkę, a 20 g sera żółtego zetrzyj. Szczypiorek posiekaj.",
  "W dużym kubku (min. 350 ml), który nadaje się do mikrofalówki, roztrzep 3 jajka ze szczyptą soli i pieprzu. Dodaj szynkę, ser i szczypiorek i wymieszaj.",
  "Podgrzewaj w mikrofalówce na pełnej mocy 1 min. Wyjmij ostrożnie, zamieszaj widelcem i podgrzewaj dalej 40–60 sekund, aż omlet będzie ścięty, bez płynnych miejsc.",
  "W tym czasie opiecz 2 kromki chleba tostowego w tosterze. Podawaj omlet w kubku lub przełóż go na talerz, z tostami.",
  "💡 Omlet urośnie w mikrofalówce, dlatego użyj dużego kubka. Uważaj, bo kubek jest gorący."
],
"Pudełko śniadaniowe z jajkami na twardo i serkiem wiejskim": [
  "Włóż 3 jajka do garnka, zalej zimną wodą i zagotuj. Od wrzenia gotuj 9 min na średnim ogniu, następnie zalej zimną wodą na 5 min, żeby wystygły.",
  "Obierz jajka i przekrój na połówki. 150 g pomidorków koktajlowych umyj i osusz. Pół awokado wyjmij z łupiny i pokrój w plastry.",
  "Do pudełka włóż 200 g serka wiejskiego, jajka, pomidorki i awokado. Skrop awokado kilkoma kroplami soku z cytryny (jeśli masz), żeby nie ściemniało.",
  "Dopraw szczyptą soli i pieprzu. 3 kromki pieczywa chrupkiego zapakuj osobno, żeby nie zmiękły.",
  "💡 Jajka na twardo w skorupkach wytrzymają w lodówce do 3 dni, ale awokado dodaj najlepiej rano."
],
"Czekoladowe smoothie bowl z bananem i masłem orzechowym": [
  "Mrożonego banana wyjmij z zamrażarki 3 min przed miksowaniem, żeby lekko zmiękł i nie uszkodził blendera.",
  "Do blendera wrzuć banana w kawałkach, 200 g skyru, 1 łyżkę kakao, 20 g odżywki białkowej i 50 ml mleka.",
  "Miksuj 1–2 min, zatrzymując blender i zgarniając masę ze ścianek, aż powstanie gęsty, jednolity krem. Jeśli blender się zacina, dolej łyżkę mleka.",
  "Przełóż krem do miski – ma być na tyle gęsty, żeby dało się go jeść łyżeczką. Na wierzchu ułóż 15 g masła orzechowego i 30 g granoli. Jedz od razu, zanim smoothie zacznie się topić."
],
"Puszysta jajecznica z twarogiem i szczypiorkiem": [
  "Szczypiorek umyj i posiekaj drobno. 100 g twarogu pokrusz widelcem na małe grudki.",
  "W misce roztrzep 3 jajka ze szczyptą soli i pieprzu, dodaj twaróg i wymieszaj.",
  "Rozpuść 1 łyżeczkę masła na patelni z powłoką nieprzywierającą na małym ogniu – nie dopuść do zbrązowienia masła.",
  "Wlej masę jajeczną i mieszaj powoli drewnianą łyżką lub łopatką, zgarniając ścięte jajko od dna, przez 3–4 min.",
  "Zdejmij patelnię z ognia, gdy jajecznica jest jeszcze lekko wilgotna i błyszcząca – dojdzie na ciepłej patelni. Posyp szczypiorkiem i podawaj od razu z 2 kromkami chleba.",
  "💡 Kluczem do puszystej jajecznicy jest mały ogień i powolne mieszanie."
],
"x-breakfast-1": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min w naczyniu z wysokimi ściankami.",
  "Wsyp 80 g płatków owsianych błyskawicznych do miski i zalej gorącym mlekiem. Wymieszaj i odstaw na 3 min, aż napęcznieją.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC energicznie łyżką, aż będzie gładka, bez grudek. Dodana do zbyt gorącej owsianki odżywka może się zważyć.",
  "Świeże maliny (50 g) umyj i delikatnie osusz. Mrożone wsyp do rondelka z 1 łyżką wody i podgrzewaj 2 min, aż puszczą sok.",
  "Wyłóż maliny na owsiankę i podawaj od razu, póki jest ciepła."
],
"x-breakfast-2": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Do miski wsyp 80 g płatków owsianych błyskawicznych i 10 g nasion chia. Zalej gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości. Chia zgęstnieje, więc w razie potrzeby dolej 2–3 łyżki mleka. Podawaj od razu, póki jest ciepła."
],
"x-breakfast-3": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Wsyp 80 g płatków owsianych błyskawicznych do miski, zalej gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "W osobnej miseczce wymieszaj 30 g odżywki WPC z 10 g gorzkiego kakao, żeby nie było grudek.",
  "Gdy owsianka lekko przestygnie, wsyp mieszankę WPC z kakao i mieszaj energicznie, aż masa będzie gładka i czekoladowa. Podawaj od razu."
],
"x-breakfast-4": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm (skórkę możesz zostawić).",
  "Do miski wsyp 80 g płatków owsianych błyskawicznych, jabłko i szczyptę cynamonu. Zalej gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości. Posyp odrobiną cynamonu i podawaj.",
  "💡 Jeśli wolisz miększe jabłko, podgrzej je 30 sekund w mikrofalówce przed dodaniem."
],
"x-breakfast-5": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Na suchej patelni podpraż 15 g płatków migdałów 1–2 min na średnim ogniu, ciągle mieszając, aż lekko się zarumienią. Przesyp je od razu na talerzyk, żeby się nie przypaliły.",
  "Zalej 80 g płatków owsianych błyskawicznych w misce gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości. Posyp płatkami migdałów i podawaj."
],
"x-breakfast-7": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Do miski wsyp 80 g płatków owsianych błyskawicznych i 10 g mielonego siemienia lnianego. Zalej gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości. Siemię lniane zagęści owsiankę, więc w razie potrzeby dolej odrobinę mleka. Podawaj od razu."
],
"x-breakfast-8": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Zalej 80 g płatków owsianych błyskawicznych w misce gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "W tym czasie pokrój 1 obrane kiwi w plasterki grubości ok. 5 mm.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości.",
  "Na wierzchu ułóż plasterki kiwi, a jeśli masz świeżą miętę, dodaj kilka listków. Podawaj od razu."
],
"x-breakfast-9": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Zalej 80 g płatków owsianych błyskawicznych w misce gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości.",
  "Zaparz kubek kawy i dolej do niej 150 ml mleka 2% (może być lekko podgrzane). Podawaj owsiankę razem z kawą z mlekiem."
],
"x-breakfast-10": [
  "Wlej 300 ml mleka 2% do rondelka i podgrzewaj na średnim ogniu 2 min, aż będzie prawie wrzeć. Możesz też podgrzać je w mikrofalówce przez ok. 2 min.",
  "Zalej 80 g płatków owsianych błyskawicznych w misce gorącym mlekiem, wymieszaj i odstaw na 3 min.",
  "Gdy owsianka lekko przestygnie, wmieszaj 30 g odżywki WPC do gładkości.",
  "Posiekaj nożem 2 kostki gorzkiej czekolady 70% na małe kawałki i posyp nimi ciepłą owsiankę. Odczekaj chwilę, żeby czekolada lekko się roztopiła.",
  "💡 Drobniej posiekana czekolada roztopi się szybciej."
],
"x-breakfast-11": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca – dojdzie na ciepłej patelni.",
  "Podawaj od razu z chlebem i pomidorem, a obok 50 g malin. Mrożone maliny rozmroź w temperaturze pokojowej lub krótko podgrzej w rondelku z 1 łyżką wody.",
  "💡 Jajecznicę zdejmuj z patelni chwilę przed pełnym ścięciem – dojdzie od ciepła patelni."
],
"x-breakfast-12": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem. Wmieszaj 10 g nasion chia i odstaw na 2 min, żeby lekko napęczniały.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj od razu z chlebem i pomidorem."
],
"x-breakfast-13": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z chlebem i pomidorem. W kubku rozmieszaj 10 g gorzkiego kakao z odrobiną gorącej wody, a potem dolej jeszcze ok. 150 ml gorącej wody i wypij jako napój."
],
"x-breakfast-14": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki. Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki, a następnie oprósz je cynamonem.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z 3 kromkami chleba żytniego na zakwasie i pomidorem, a plasterki jabłka z cynamonem zjedz na deser."
],
"x-breakfast-15": [
  "Na suchej patelni podpraż 15 g płatków migdałów 1–2 min na średnim ogniu, ciągle mieszając, aż się lekko zarumienią. Przesyp je od razu na talerzyk.",
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem. Pomidor umyj i pokrój w plasterki.",
  "Na tej samej patelni rozpuść 10 g masła na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z 3 kromkami chleba żytniego na zakwasie i pomidorem, posypując jajecznicę uprażonymi migdałami."
],
"x-breakfast-16": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z chlebem i pomidorem, a jako słodki dodatek zjedz 20 g rodzynek sułtańskich."
],
"x-breakfast-17": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem. Wmieszaj 10 g mielonego siemienia lnianego i odstaw na 2 min.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj od razu z chlebem i pomidorem."
],
"x-breakfast-18": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki. 1 obrane kiwi pokrój w plasterki grubości ok. 5 mm.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z 3 kromkami chleba żytniego na zakwasie i pomidorem. Na deser ułóż plasterki kiwi i, jeśli masz, kilka listków mięty."
],
"x-breakfast-19": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Zaparz kubek kawy i dolej do niej 150 ml mleka 2%. Podawaj jajecznicę z chlebem, pomidorem i kawą."
],
"x-breakfast-20": [
  "Rozbij 4 jajka L do miski, dodaj szczyptę soli i ¼ łyżeczki pieprzu i roztrzep widelcem, aż białka połączą się z żółtkami.",
  "Pomidor umyj i pokrój w plasterki grubości ok. 5 mm. Jeśli lubisz, opiecz 3 kromki chleba żytniego na zakwasie w tosterze.",
  "Rozpuść 10 g masła na patelni z powłoką nieprzywierającą na średnim ogniu, aż zacznie się pienić, ale zanim zbrązowieje. Wlej jajka.",
  "Mieszaj łopatką, zgarniając ścięte jajko od brzegów do środka, przez 3–4 min. Zdejmij patelnię z ognia, gdy jajecznica jest już ścięta, ale jeszcze lekko błyszcząca.",
  "Podawaj z chlebem i pomidorem, a na deser zjedz 2 kostki gorzkiej czekolady 70%."
]
});
Object.assign(KROKI_PELNE, {
"x-breakfast-21": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a obok na talerzu połóż 50 g malin do zjedzenia na deser.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-22": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Posyp ogórek 10 g nasion chia, dzieląc je równo na 3 bułki.",
  "Przykryj górnymi połówkami bułek i lekko dociśnij dłonią, żeby nasiona przylgnęły do ogórka. Podaj od razu.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-23": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Wsyp 10 g gorzkiego kakao do kubka, zalej 2–3 łyżkami gorącej wody i rozmieszaj na gładką pastę, żeby nie zostały grudki. Dolej gorącej wody do pełna (ok. 200 ml), zamieszaj i podaj jako napój do kanapek.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-24": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Oprósz je ¼ łyżeczki cynamonu i delikatnie przewróć, żeby przyprawa dobrze je pokryła.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a obok na talerzu ułóż plasterki jabłka z cynamonem jako słodki dodatek.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-25": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a obok na talerzu nasyp 15 g płatków migdałów jako chrupiący dodatek.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-26": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a obok na talerzu nasyp 20 g rodzynek sułtańskich jako słodki dodatek.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-27": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Posyp ogórek 10 g mielonego siemienia lnianego, dzieląc je równo na 3 bułki.",
  "Przykryj górnymi połówkami bułek i lekko dociśnij dłonią. Podaj od razu.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-28": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a obok na talerzu ułóż plasterki kiwi, przybrane listkami mięty.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-29": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z kanapkami.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-30": [
  "Ogórek umyj, odetnij końcówki i pokrój w cienkie plasterki grubości ok. 3 mm. 40 g sera Gouda pokrój w cienkie plastry, jeśli nie masz go już pokrojonego.",
  "Przekrój 3 bułki grahamki poziomo na pół nożem z ząbkami, delikatnie i bez nacisku, żeby ich nie zgnieść.",
  "Na dolne połówki ułóż 100 g szynki z piersi kurczaka (ok. 33 g na bułkę), a na szynce ser.",
  "Dołóż plasterki ogórka i oprósz szczyptą pieprzu. Przykryj górnymi połówkami bułek i lekko dociśnij dłonią.",
  "Kanapki podaj od razu, a na deser zjedz 2 kostki gorzkiej czekolady 70%.",
  "💡 Kanapki możesz zrobić wieczorem i zawinąć w papier, ale plasterki ogórka dołóż dopiero rano – wtedy bułki nie zmiękną."
],
"x-breakfast-31": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze, a obok wyłóż 50 g malin.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-32": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko. Wmieszaj 10 g nasion chia i odstaw na 2–3 min, żeby lekko napęczniały.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-33": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski. Wsyp 10 g gorzkiego kakao i mieszaj łyżką, aż skyr będzie jednolicie brązowy, bez smug i grudek.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-34": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm. Wymieszaj z ¼ łyżeczki cynamonu.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze, a obok rozsyp jabłko z cynamonem.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-35": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru oraz 15 g płatków migdałów, żeby zostały chrupiące.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-36": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze i rozsyp na wierzchu 20 g rodzynek sułtańskich.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-37": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski. Wmieszaj 10 g mielonego siemienia lnianego i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-38": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze obok bananów, a jeśli masz miętę, dodaj kilka listków.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-39": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru, żeby została chrupiąca.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem ze skyrem.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-40": [
  "Przełóż 2 opakowania skyru naturalnego (razem 300 g) do głębokiej miski i zamieszaj łyżką na gładko.",
  "Duży banan obierz i pokrój w plasterki grubości ok. 5 mm. Ułóż je na skyrze.",
  "2 kostki gorzkiej czekolady 70% posiekaj nożem na drobne kawałki.",
  "Tuż przed jedzeniem posyp całość 70 g granoli bez cukru i posiekaną czekoladą.",
  "💡 Granolę dodawaj zawsze na samym końcu, bo szybko mięknie. Jeśli bierzesz śniadanie do pracy, zabierz ją w osobnym woreczku."
],
"x-breakfast-41": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "Na pastę wyłóż 50 g malin i lekko je dociśnij łyżką, żeby się nie zsuwały.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-42": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Wmieszaj do pasty 10 g nasion chia i odstaw na 2–3 min, żeby nasiona lekko napęczniały.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-43": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego, 25 g miodu i 10 g gorzkiego kakao, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta o jednolitym czekoladowym kolorze.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-44": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w drobną kostkę ok. 5 mm.",
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Wmieszaj do pasty jabłko i ¼ łyżeczki cynamonu.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-45": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "Posyp wierzch pasty 15 g płatków migdałów i lekko je dociśnij.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-46": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Wmieszaj do pasty 20 g rodzynek sułtańskich.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-47": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego, 25 g miodu i 10 g mielonego siemienia lnianego, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-48": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "Na pastę ułóż plasterki kiwi i, jeśli masz, kilka listków mięty.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-49": [
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z kajzerkami.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
],
"x-breakfast-50": [
  "2 kostki gorzkiej czekolady 70% zetrzyj na tarce o drobnych oczkach albo posiekaj drobno nożem.",
  "Do miski włóż 200 g twarogu półtłustego i rozgnieć widelcem na drobne grudki.",
  "Dodaj 100 g jogurtu naturalnego i 25 g miodu, a następnie mieszaj ok. 1 min, aż powstanie gładka, kremowa pasta.",
  "Przekrój 2 kajzerki poziomo. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Rozłóż pastę twarogową równo na wszystkich połówkach kajzerek i wyrównaj łyżką.",
  "Posyp pastę startą czekoladą i podaj od razu, póki kajzerki są jeszcze ciepłe.",
  "💡 Pastę (bez owoców i dodatków) możesz zrobić dzień wcześniej – w zamkniętym pojemniku w lodówce wytrzyma do 2 dni."
]
});
Object.assign(KROKI_PELNE, {
"x-breakfast-51": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz, posmaruj 1 łyżeczką dżemu 100% i rozłóż na wierzchu 50 g malin.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-52": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych, 10 g nasion chia i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki i nasiona zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-53": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych, 10 g gorzkiego kakao i szczyptę soli, wymieszaj do uzyskania jednolitego koloru i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-54": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Oprósz je ¼ łyżeczki cynamonu.",
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę, rozprowadź łyżką w równą warstwę i ułóż na wierzchu plasterki jabłka z cynamonem.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-55": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz, posmaruj 1 łyżeczką dżemu 100% i posyp 15 g płatków migdałów.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-56": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych, 20 g rodzynek sułtańskich i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-57": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych, 10 g mielonego siemienia lnianego i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-58": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz, posmaruj 1 łyżeczką dżemu 100% i ułóż na wierzchu plasterki kiwi oraz listki mięty.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-59": [
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz i posmaruj 1 łyżeczką dżemu 100%.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z omletem.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-60": [
  "2 kostki gorzkiej czekolady 70% posiekaj nożem na małe kawałki.",
  "Banana obierz, wrzuć do dużej miski i rozgnieć widelcem na gładką papkę.",
  "Wbij do miski 4 jajka i roztrzep je widelcem z bananem. Dodaj 40 g płatków owsianych i szczyptę soli, wymieszaj i odstaw na 2 min, żeby płatki zmiękły.",
  "Rozgrzej patelnię z powłoką nieprzywierającą (ok. 24 cm) na średnim ogniu przez 1 min, potem zmniejsz ogień na mały. Wylej masę i rozprowadź łyżką w równą warstwę.",
  "Przykryj patelnię pokrywką i smaż 5–6 min, nie mieszając, aż omlet całkowicie się zetnie, także na wierzchu, a spód lekko się zrumieni. Środek ma być suchy, bez płynnego jajka.",
  "Zsuń omlet na talerz, posmaruj 1 łyżeczką dżemu 100% i posyp gorący omlet posiekaną czekoladą – po minucie zacznie się topić.",
  "💡 Omlet najlepiej smakuje od razu, ale po przestudzeniu możesz go zwinąć w rulon i zabrać ze sobą – na zimno też jest dobry."
],
"x-breakfast-61": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu oraz 50 g malin na deser.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-62": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Posyp ser 10 g nasion chia.",
  "Przykryj pozostałymi 2 kromkami i lekko dociśnij. Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-63": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Wsyp 10 g gorzkiego kakao do kubka, zalej 2–3 łyżkami gorącej wody i rozmieszaj na gładką pastę, żeby nie zostały grudki. Dolej gorącej wody do pełna (ok. 200 ml), zamieszaj i podaj jako napój do tostów.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-64": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Oprósz je ¼ łyżeczki cynamonu.",
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Plasterki jabłka z cynamonem podaj obok tostów jako słodki deser.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-65": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Obok tostów nasyp 15 g płatków migdałów jako chrupiący dodatek.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-66": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Obok tostów nasyp 20 g rodzynek sułtańskich jako słodki dodatek.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-67": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Posyp ser 10 g mielonego siemienia lnianego.",
  "Przykryj pozostałymi 2 kromkami i lekko dociśnij. Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-68": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Plasterki kiwi (z miętą) podaj obok tostów na deser.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-69": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z tostami.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-70": [
  "Włącz opiekacz, żeby się nagrzał. Mozzarellę (125 g) odcedź z zalewy, dobrze osusz ręcznikiem papierowym, bo inaczej tosty rozmokną, i pokrój w plasterki grubości ok. 5 mm.",
  "Na 2 kromkach chleba tostowego pełnoziarnistego ułóż po 30 g szynki (razem 60 g), a na szynce plasterki mozzarelli. Przykryj pozostałymi 2 kromkami i lekko dociśnij.",
  "Włóż tosty do opiekacza, zamknij i opiekaj 3–4 min, aż chleb się zrumieni, a mozzarella się rozpuści.",
  "Wyjmij tosty drewnianą szpatułką i odczekaj 1 min, bo ser w środku jest bardzo gorący. Przekrój po przekątnej i podaj z 1–2 łyżkami ketchupu.",
  "Na deser zjedz 2 kostki gorzkiej czekolady 70%.",
  "💡 Mozzarellę wyjmij z lodówki kilka minut przed użyciem – zimna topi się wolniej."
],
"x-breakfast-71": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski, nałóż na wierzch 15 g masła orzechowego i dodaj 50 g malin.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-72": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC i 10 g nasion chia. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-73": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC i 10 g gorzkiego kakao. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-74": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w drobną kostkę ok. 1 cm.",
  "Wlej 300 ml mleka do garnka, dodaj jabłko i ¼ łyżeczki cynamonu. Zagrzej na średnim ogniu do wrzenia i gotuj 2 min, żeby jabłko zmiękło. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-75": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski, nałóż na wierzch 15 g masła orzechowego i posyp 15 g płatków migdałów.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-76": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki. Razem z kaszą dodaj 20 g rodzynek sułtańskich.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-77": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC i 10 g mielonego siemienia lnianego. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-78": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego. Obok ułóż plasterki kiwi, a na koniec dodaj listki mięty.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-79": [
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z kaszą.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
],
"x-breakfast-80": [
  "2 kostki gorzkiej czekolady 70% posiekaj nożem na małe kawałki.",
  "Wlej 300 ml mleka do garnka (najlepiej z grubym dnem) i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego i wsypuj 80 g kaszy manny błyskawicznej cienkim strumieniem, cały czas mieszając łyżką lub trzepaczką, żeby nie powstały grudki.",
  "Gotuj 1–2 min, mieszając, aż kasza zgęstnieje. Zdejmij garnek z ognia i odstaw na 1 min.",
  "Wmieszaj 25 g odżywki białkowej WPC oraz posiekaną czekoladę. Odczekanie jest ważne, bo w zbyt gorącej masie WPC może się zważyć. Mieszaj do gładkości, a jeśli kasza jest za gęsta, dolej 2–3 łyżki mleka.",
  "Przełóż kaszę do miski i nałóż na wierzch 15 g masła orzechowego.",
  "💡 Kasza manna szybko gęstnieje po ostygnięciu – jeśli nie zjesz jej od razu, dolej łyżkę mleka i podgrzej."
]
});
Object.assign(KROKI_PELNE, {
"x-breakfast-81": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a obok na talerzu połóż 50 g malin do zjedzenia na deser.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-82": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Posyp całość 10 g nasion chia.",
  "Dopraw świeżo mielonym pieprzem i od razu podawaj, póki kajzerki są jeszcze ciepłe.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-83": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Wsyp 10 g gorzkiego kakao do kubka, zalej 2–3 łyżkami gorącej wody i rozmieszaj na gładką pastę, żeby nie zostały grudki. Dolej gorącej wody do pełna (ok. 200 ml), zamieszaj i podaj jako napój do kanapek.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-84": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Oprósz je ¼ łyżeczki cynamonu.",
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a obok na talerzu ułóż plasterki jabłka z cynamonem jako deser.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-85": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a obok na talerzu nasyp 15 g płatków migdałów jako chrupiący dodatek.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-86": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a obok na talerzu nasyp 20 g rodzynek sułtańskich jako słodki dodatek.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-87": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Posyp całość 10 g mielonego siemienia lnianego.",
  "Dopraw świeżo mielonym pieprzem i od razu podawaj, póki kajzerki są jeszcze ciepłe.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-88": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a obok na talerzu ułóż plasterki kiwi, przybrane listkami mięty.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-89": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z kanapkami.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-90": [
  "Przekrój 2 kajzerki poziomo na pół. Jeśli lubisz chrupiące, podpiecz połówki 2 min w tosterze.",
  "Na każdą połówkę nałóż serek wiejski High Protein (200 g razem, ok. 50 g na połówkę) i wyrównaj łyżką.",
  "50 g łososia wędzonego podziel na 4 porcje i ułóż je na serku. Dopraw świeżo mielonym pieprzem.",
  "Kanapki podaj od razu, a na deser zjedz 2 kostki gorzkiej czekolady 70%.",
  "💡 Otwarty serek i łososia trzymaj w lodówce i zużyj w ciągu 2 dni."
],
"x-breakfast-91": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Obok podaj 50 g malin na deser.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-92": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem. Wmieszaj 10 g nasion chia.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-93": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie.",
  "Wsyp 10 g gorzkiego kakao do kubka, zalej 2–3 łyżkami gorącej wody i rozmieszaj na gładką pastę, żeby nie zostały grudki. Dolej gorącej wody do pełna (ok. 200 ml), zamieszaj i podaj jako napój do tortilli.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-94": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w cienkie plasterki grubości ok. 3 mm. Oprósz je ¼ łyżeczki cynamonu.",
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Obok podaj plasterki jabłka z cynamonem na deser.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-95": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Obok podaj 15 g płatków migdałów jako chrupiący dodatek.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-96": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Obok podaj 20 g rodzynek sułtańskich jako słodki dodatek.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-97": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem. Wmieszaj 10 g mielonego siemienia lnianego.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-98": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Obok podaj plasterki kiwi z miętą na deser.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-99": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z tortillą.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-100": [
  "Opłucz garść rukoli i dobrze osusz. Wbij 3 jajka do miseczki, dodaj szczyptę soli i szczyptę pieprzu.",
  "Roztrzep jajka widelcem, aż białko połączy się z żółtkiem.",
  "Podgrzej duży placek tortilli pełnoziarnistej 30 sekund na suchej patelni z powłoką nieprzywierającą na średnim ogniu, obracając go po 15 sekundach. Przełóż na talerz.",
  "Na tę samą patelnię wylej jajka. Smaż na średnim ogniu 3–4 min, mieszając szpatułką, aż całkowicie się zetną i nie będzie płynnych części.",
  "Wyłóż jajecznicę na środek tortilli, posyp 30 g startego sera, który od ciepła lekko się roztopi, i dodaj rukolę.",
  "Zagnij boki tortilli do środka i ciasno zwiń. Jeśli chcesz, przekrój rulon na pół po skosie. Na deser zjedz 2 kostki gorzkiej czekolady 70%.",
  "💡 Zwiniętą tortillę możesz owinąć folią lub papierem i zabrać ze sobą – najlepiej zjeść ją w ciągu 2–3 godzin."
],
"x-breakfast-101": [
  "Przygotuj maliny: 50 g świeżych opłucz delikatnie na sitku i osusz na ręczniku papierowym. Jeśli są mrożone, wsyp 50 g do małego garnka z 1 łyżką wody, zagotuj i gotuj na małym ogniu 2 min, a potem odstaw do przestudzenia.",
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów. Dodaj 50 g malin.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-102": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski, wmieszaj 10 g nasion chia i odstaw na 2 min, żeby jaglanka lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-103": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje. Wmieszaj 10 g gorzkiego kakao, aż kasza będzie jednolicie brązowa.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-104": [
  "Pół jabłka umyj, usuń gniazdo nasienne i pokrój w kostkę ok. 1 cm.",
  "Wlej 200 ml mleka do małego garnka, dodaj jabłko i ¼ łyżeczki cynamonu, po czym zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-105": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek, 15 g posiekanych orzechów oraz 15 g płatków migdałów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-106": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i 20 g rodzynek sułtańskich, a następnie gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-107": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski, wmieszaj 10 g mielonego siemienia lnianego i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-108": [
  "Obierz 1 kiwi nożykiem lub obieraczką i pokrój w plasterki grubości ok. 5 mm. Jeśli masz miętę, oberwij kilka listków.",
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów. Obok ułóż plasterki kiwi, a na koniec dodaj listki mięty.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-109": [
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek oraz 15 g posiekanych orzechów.",
  "Zaparz kubek kawy, dolej 150 ml mleka 2% i zamieszaj. Podaj kawę razem z jaglanką.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
],
"x-breakfast-110": [
  "2 kostki gorzkiej czekolady 70% posiekaj nożem na małe kawałki.",
  "Wlej 200 ml mleka do małego garnka i zagrzej na średnim ogniu do wrzenia. Pilnuj garnka, bo mleko szybko kipi.",
  "Zmniejsz ogień do małego, wsyp 70 g płatków jaglanych i gotuj 2–3 min, mieszając, aż masa zgęstnieje.",
  "Przełóż jaglankę do miski i odstaw na 2 min, żeby lekko przestygła i nie rozrzedziła skyru.",
  "Nałóż na wierzch 150 g skyru waniliowego i posyp garścią borówek, 15 g posiekanych orzechów oraz posiekaną czekoladą.",
  "💡 Jaglankę możesz ugotować wieczorem i trzymać w lodówce do rana. Skyr i dodatki dodaj dopiero przed jedzeniem."
]
});
