import { useState, useEffect } from "react";

const UNIVERSITIES = [
  // ─── GERMANY ───────────────────────────────────────────────────────────────
  {
    id: 1, name: "AES Aerospace Embedded Solutions GmbH", country: "Germany", flag: "🇩🇪",
    focus: "Aerospace / composite materials", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Münih Bölgesi · Büyükşehir · Çok Pahalı", 
    cityDetails: "Bavyera'nın başkenti Münih ve çevresinde yer alan elit endüstri bölgesi. Almanya'nın açık ara en zengin ve alım gücü en yüksek bölgesi. Otomotiv (BMW, Audi), havacılık ve ileri teknoloji sanayisi için Avrupa'nın kalbi sayılır. Mükemmel bir güvenlik, sıfır bürokrasi sürprizi ve gelişmiş toplu taşıma ağı (U-Bahn/S-Bahn) sunar. Ancak konaklama son derece pahalıdır. Ortalama bir oda veya WG (paylaşımlı daire) için aylık 800 - 1300 Euro arası bir bütçeyi gözden çıkarmak gerekir. Uluslararası öğrenci ve mühendis ekosistemi paha biçilemez düzeydedir.", 
    emails: [{ label: "Genel", address: "info@aes.de" }],
    angle: "Composite manufacturing (vacuum infusion), SolidWorks/Fusion 360. Highlight ESTU Solar Team structural composite work.",
  },
  {
    id: 2, name: "Daimler AG", country: "Germany", flag: "🇩🇪",
    focus: "Automotive / lightweight materials", tier: "reach", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Stuttgart · Büyükşehir · Pahalı", 
    cityDetails: "Baden-Württemberg eyaletinin başkenti, Almanya'nın mühendislik beşiği (Mercedes-Benz, Porsche, Bosch'un doğduğu yer). Her köşesinde bir AR-GE merkezi veya test laboratuvarı görebilirsiniz. İş ve staj imkanları inanılmaz çeşitlidir. Endüstriyel zenginlik kiraları da yukarı çeker. Aylık 700 - 1100 Euro konaklama bütçesi gerekir. Engebeli bir topoğrafyaya sahiptir ve her yere yürüme mesafesinde olmasa da, mühendislik ekosistemi açısından kariyer yapan biri için bir cennettir.", 
    emails: [{ label: "Genel İletişim", address: "dialog@mercedes-benz.com" }, { label: "HR Hizmetleri", address: "myhrservice@mercedes-benz.com" }],
    angle: "Lightweight composite & metallic materials, phase diagrams, heat treatment. Anot Plastic & Mold internship shows industry readiness.",
  },
  {
    id: 3, name: "Elring Klinger AG", country: "Germany", flag: "🇩🇪",
    focus: "Sealing / polymer / composite materials", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Dettingen an der Erms · İlçe/Kasaba · Çok Uygun", 
    cityDetails: "Stuttgart'ın güneyinde, yeşillikler, ormanlar ve tepeler arasında kurulu sakin ve huzurlu bir Güney Almanya kasabası. Trafik gürültüsü, suç veya büyükşehir kargaşası kesinlikle yaşanmaz. Herkes iş ve ev arasında bir rutine sahiptir. Boş zamanlarda bisiklet sürmek, doğa yürüyüşü yapmak popülerdir. Kiralar ortalama bir büyükşehire kıyasla neredeyse yarı yarıyadır (Aylık 400 - 600 Euro). Sosyal ve eğlence hayatı yavaş olsa da, yoğun bir staj döneminde tamamen işe odaklanmak için ideal, stresten uzak bir yaşam sunar.", 
    emails: [{ label: "Yetenek Kazanım", address: "talent-acquisition@elringklinger.com" }],
    angle: "Polymer chemistry, polymer processing, injection moulding experience. Very practical match.",
  },
  {
    id: 4, name: "LEIBNIZ-INSTITUT FUR KATALYSE (Universität Rostock)", country: "Germany", flag: "🇩🇪",
    focus: "Catalysis / surface chemistry / functional materials", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Rostock · Kıyı/Liman Şehri · Öğrenci Dostu / Uygun", 
    cityDetails: "Güneşin ve denizin bol olduğu Baltık kıyısında tarihi (Hanseatic) bir liman şehri. 1419'da kurulan Rostock Üniversitesi sayesinde yoğun ve köklü bir öğrenci kültürü mevcuttur. Çok sayıda bisikletli, rüzgarlı plajlar (Warnemünde bölgesi) ve kırmızı tuğlalı tarihi sokaklara sahiptir. Berlin'e veya güneydeki sanayi merkezlerine kıyasla yaşam fiyatları son derece uygundur (Kiralar 350 - 600 Euro). Öğrenci dernekleri üzerinden ucuz eğlence ve dayanışma kültürü yüksektir.", 
    emails: [{ label: "Staj Başvuru", address: "bewerbungen@catalysis.de" }, { label: "Genel", address: "info@catalysis.de" }, { label: "Prof. Beller (Hom. Kataliz)", address: "Matthias.Beller@catalysis.de" }, { label: "Prof. Brückner (In-Situ)", address: "Angelika.Brueckner@catalysis.de" }, { label: "Dr. Wohlrab (İnorg. Malzeme)", address: "sebastian.wohlrab@catalysis.de" }],
    angle: "Electrochemistry, inorganic chemistry, materials characterization (SEM/EDX). Research institute — strong academic framing needed.",
  },
  {
    id: 5, name: "Max Planck Institut für Eisenforschung GmbH", country: "Germany", flag: "🇩🇪",
    focus: "Steel / metallic materials / corrosion", tier: "reach", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Düsseldorf · Metropol · Çok Pahalı", 
    cityDetails: "Kuzey Ren-Vestfalya (NRW) eyaletinin idari ve ticari başkenti. Çok kozmopolit, uluslararası expat veya yönetici sınıflarının yaşadığı şık ve modern bir şehirdir. Avrupa'nın ünlü ticaret nehirlerinden Ren'in kıyısındadır. Uluslararası büyük havalimanı ve tren ağları ile tüm Avrupa'nın kavşağı konumundadır. Yaşam standartları olağanüstü, eğlence hayatı doruktadır fakat konut piyasasında (WG odaları için) bütçe 700 - 1200 Euro arasında değişiklik gösterebilir.", 
    emails: [{ label: "Staj Sorumlusu (C. Scheu)", address: "c.scheu@mpie.de" }, { label: "Prof. Raabe (Mikroyapı Fiz.)", address: "raabe@mpie.de" }, { label: "Prof. Dehm (Nano-Mekanik)", address: "dehm@mpie.de" }, { label: "Dr. Gault (At. Prob)", address: "b.gault@mpie.de" }],
    angle: "Metallic Materials I & II, electrochemistry, phase diagrams. SEM/EDX characterization skills. World-class institute — lead with Prof. Ayas reference.",
  },
  {
    id: 6, name: "Max-Planck-Institut für Festkörperforschung", country: "Germany", flag: "🇩🇪",
    focus: "Solid state physics / advanced materials", tier: "reach", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Stuttgart · Büyükşehir · Pahalı", 
    cityDetails: "Almanya ve Avrupa genelinde otomotiv ve katı hal fiziği/ileri malzeme araştırmalarının tam merkezi. En yüksek kalite ve inovasyonların gerçekleştiği enstitü bölgesidir. Şehir çok çalışkan, refah seviyesi üst sınırda ve göçmenlik/expat entegrasyonuna son derece açıktır. Ancak rekabetçi atmosfer barınma fiyatlarına da (%30-40 arası prim) yansır. Uzun vadeli akademik ve endüstriyel ağ (Network) kurmak için muazzamdır.", 
    emails: [{ label: "COMP@SS Staj Programı", address: "compass@fkf.mpg.de" }],
    angle: "Non-crystalline materials, physical properties of materials, characterization techniques. Very competitive — strongest application needed.",
  },
  {
    id: 7, name: "Netzsch Feinmahltechnik GmbH", country: "Germany", flag: "🇩🇪",
    focus: "Particle technology / powder processing", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Selb · Sınır Kasabası · Çok Uygun", 
    cityDetails: "Bavyera ile Çekya sınırının tam birleştiği noktada yer alan sessiz bir ilçe. Tarihsel olarak Almanya'nın porselen başkentidir (Rosenthal, Hutschenreuther) ve köklü bir seramik-işleme kültürü mevcuttur. Eğlence hayatı, büyük kulüpler veya yoğun öğrenci popülasyonu bulamazsınız ancak doğanın içinde tam bir laboratuvar/staj huzuru sağlar. Konaklama son derece ucuzdur; 250 - 450 Euro aralığında bütçeyi sarsmayan, bol pencereli rahat bir dairede/odada kalınabilir.", 
    emails: [{ label: "Genel", address: "info.nft@netzsch.com" }],
    angle: "Particle size control mechanisms coursework, raw materials & unit operations, ceramic processing.",
  },
  {
    id: 8, name: "SBK Stahlbau GmbH", country: "Germany", flag: "🇩🇪",
    focus: "Steel structures / metal fabrication", tier: "safe", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Blankenburg · Dağ/Orman Kasabası · Çok Uygun", 
    cityDetails: "Almanya'nın meşhur Harz dağlarının eteğindedir. Bir tabloyu andıran ormanlık tepesi ve tarihi dokusu vardır. Fabrikanın olduğu bu tip yerleşimler, tamamen sanayi vardiyalarına odaklı bir hayat yaşatır. Sessizlik, tertemiz dağ havası ve mükemmel bir güvenlik hakimdir. Metropol olanaklarından yoksundur ancak market ve konaklama harcamaları anlamında büyükşehirlere göre size ciddi bir birikim şansı tanır (Kira 300 - 500 Euro).", 
    emails: [{ label: "Genel", address: "info@sbk-web.de" }],
    angle: "Metallic materials, statics & strength of materials, manufacturing with materials. Solid safe option.",
  },
  {
    id: 9, name: "TRW Automotive GmbH", country: "Germany", flag: "🇩🇪",
    focus: "Automotive safety materials", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Koblenz Bölgesi · Nehir Şehri · Makul", 
    cityDetails: "Ren ve Mosel nehirlerinin birleştiği ve sayısız kalenin bulunduğu muazzam manzaralı, UNESCO mirası rotalar üzerindedir. Nehrin sağladığı ticaret sayesinde canlı, ancak büyük şehirlerdeki stresi barındırmayan dengeli bir orta bölgedir. Şarap bağları ve vadilerle çevrilidir, doğa aktiviteleri için muhteşemdir. Ev/kiralık oda bulmak ne çok zor ne çok kolaydır; kira ortalamaları aylık 500 - 750 Euro bandında dengelenmiştir.", 
    emails: [{ label: "Staj (D. Prinz)", address: "daniela.prinz@trw.com" }],
    angle: "Polymer + metallic materials processing, quality control background, industry internship experience.",
  },
  {
    id: 10, name: "Technische Universität Darmstadt", country: "Germany", flag: "🇩🇪",
    focus: "Materials science research", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Darmstadt · Bilim Şehri · Orta/Pahalı", 
    cityDetails: "Frankfurt havalimanına yalnızca 30-40 dakika mesafede olup, resmi olarak 'Bilim Şehri' (Wissenschaftsstadt) unvanına sahiptir. Avrupa Uzay Ajansı merkezi (ESOC) ve TU Darmstadt nüfusu sayesinde şehrin geneli araştırmacı, mühendis ve gençlerden oluşur. Çok nezih ama biraz akademik bir kalabalıktır. Kiralar Frankfurt'un etkisinde kalarak biraz yüksek (600 - 900 Euro) seyretse de, entelektüel ve kariyer açısından doyurucudur.", 
    emails: [{ label: "Erasmus Staj Ofisi", address: "europe-internships@zv.tu-darmstadt.de" }],
    angle: "Academic framing: Erasmus track record, materials characterization, research lab experience. Reference from Prof. Ayas.",
  },
  {
    id: 11, name: "Technische Universität Berlin", country: "Germany", flag: "🇩🇪",
    focus: "Materials science & engineering research", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Berlin · Metropol Başkent · Orta/Pahalı", 
    cityDetails: "10-15 yıl önce öğrenci ve sanatçılar için cennet olan Berlin, artan popülasyon ve teknoloji üslerinin gelişiyle barınma konusunda bir kabusa dönüşmüştür (Ev bulmak şansa ve uzun kuyruklara tabidir, kira 700 - 1100 Euro). Ancak Avrupa müzeleri, start-up dünyası, eşsiz kulüp yaşamı, 24 saat yaşayan dinamik kozmopolit yapısı (neredeyse İngilizce konuşarak her yere entegre olunabilmesi) sayesinde paha biçilmez bir hayat tecrübesi sunar.", 
    emails: [{ label: "Öğrenci Hareketliliği", address: "studentmobility@international.tu-berlin.de" }, { label: "Koordinatör", address: "uta.kirchner@tu-berlin.de" }],
    angle: "SEM/XRD characterization, composite manufacturing, Erasmus mobility shows adaptability.",
  },
  {
    id: 12, name: "Technische Universität München", country: "Germany", flag: "🇩🇪",
    focus: "Advanced materials / aerospace", tier: "reach", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Münih · Metropol · Çok Pahalı", 
    cityDetails: "Hem Almanya'nın hem de Avrupa'nın yüksek teknoloji (TUM, Max Planck) başkenti olup aynı zamanda yaşam maliyeti zirve olan şehridir. Kış sporu, doğa ve Alpler kültürünün çok yoğun yaşandığı Bavyera başkentinin toplu taşıması (U-Bahn vb.) harikadır. Barınma her öğrencinin cüzdanını yıpratır (Aylık 900 - 1400 Euro), ancak alacağınız prestijli akademik-eğitim ağı sayesinde harcanan bütçe uluslararası mülakatlarda kesinlikle geri öder.", 
    emails: [{ label: "Erasmus Genel", address: "erasmus@tum.de" }, { label: "Erasmus Staj", address: "tumerasmus-praktikum@zv.tum.de" }],
    angle: "Top-tier. Lead with Erasmus experience + composite hands-on + Prof. Ayas reference. Strongest possible application.",
  },
  {
    id: 13, name: "UNIVERSITAET BIELEFELD", country: "Germany", flag: "🇩🇪",
    focus: "Materials / interdisciplinary science", tier: "safe", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Bielefeld · Orta Şehir (Kampüs) · Uygun", 
    cityDetails: "Kuzey bölgesindeki ormanlar arasına yerleşmiş çok düzgün, sakin bir şehirdir. Şehir devasa, kapalı bir mimariye sahip Bielefeld Üniversitesi (ünlü hol sistemi) etrafında döner. Toplu taşıma tramvaylarla rahattır. Çoğu büyük Alman şehrine nazaran (Bremen veya Hannover hariç) yaşam çok daha dingin ve ekonomiktir. Konaklama bulmak görece kolaydır ve fiyatlar (400 - 650 Euro) aylık öğrenci hibesine gayet uygundur.", 
    emails: [{ label: "Erasmus Staj", address: "erasmus-praktikum@uni-bielefeld.de" }, { label: "Uluslararası Ofis", address: "io@uni-bielefeld.de" }],
    angle: "Broad materials background, analytical & characterization skills, mention Material Advantage Turkey founding role.",
  },
  {
    id: 14, name: "Universität zu Köln", country: "Germany", flag: "🇩🇪",
    focus: "Chemistry / materials chemistry", tier: "safe", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Köln · Büyükşehir · Pahalı", 
    cityDetails: "Almanya içindeki açık ara en sıcakkanlı, karnaval zihniyetli ve neşeli şehridir. Devasa iki kuleli Katedral (Dom) çevresinde yoğunlaşan gece hayatı, nehir boyu barları ve çok fazla uluslararası değişim öğrencisi ile tam bir parti-öğrenci havası vardır. Ancak çok kalabalık olduğu için konut azlığı büyüktür. Kalacak düzgün bir yer genellikle bütçeyi 700 - 1100 Euro arasında zorlayabilir.", 
    emails: [{ label: "Erasmus Öğrenci", address: "erasmus_students@verw.uni-koeln.de" }],
    angle: "Electrochemistry, general chemistry, non-crystalline materials, thermodynamics.",
  },
  // ─── BELGIUM ───────────────────────────────────────────────────────────────
  {
    id: 15, name: "MOBI – Mobility, Logistics & Automotive Technology Research Centre", country: "Belgium", flag: "🇧🇪",
    focus: "Automotive / e-mobility / lightweight materials", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Brüksel · Avrupa Başkenti · Çok Pahalı", 
    cityDetails: "Avrupa Parlamentosu ve uluslararası derneklerle dolu bir merkez. Bir sokakta tamamen Fransızca konuşulurken, diğerinde sadece İngilizce hakim olabilir. Yemek fiyatları (market dahil) pahalıdır ancak kültürel harmanı eşsizdir. Brüksel aynı zamanda dev bir araştırma lobisine (MOBI vb.) ev sahipliği yapar. Kira piyasası tamamen rekabetçidir (700-1200 Euro). Dikkatli olup güvenli bölgelerinde yaşamak şarttır.", 
    emails: [{ label: "MOBI Araştırma Merkezi", address: "mobi@vub.be" }, { label: "Uluslararası İlişkiler", address: "international.relations@vub.be" }],
    angle: "ESTU Solar Team battery vehicle project is a perfect match. Composite + lightweight material + automotive sustainability angle.",
  },
  {
    id: 16, name: "VRIJE UNIVERSITEIT BRUSSEL", country: "Belgium", flag: "🇧🇪",
    focus: "Materials research / engineering", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Brüksel (VUB) · Metropol · Çok Pahalı", 
    cityDetails: "Vrije Universiteit Brussel, şehrin daha elit, uluslararası araştırmacı, expat ve Flaman kimliği taşıyan bölgesindedir. Sürekli bilim konferanslarının, projelerin toplantılarının yapıldığı uluslararası ağlara bağlantı imkanı çok büyüktür. Yaşam kalitesi ve akademik itibarı muazzam olsa da ulaşımdan markete her şey pahalı ve yüksek bütçeli avrupa başkenti standardındadır.", 
    emails: [{ label: "Gelen Öğrenciler", address: "exchange.incoming@vub.be" }, { label: "Erasmus Projeleri", address: "erasmusprojects@vub.be" }],
    angle: "Academic research angle. Erasmus mobility record, characterization skills, strong reference letters.",
  },
  // ─── FINLAND ───────────────────────────────────────────────────────────────
  {
    id: 17, name: "Aalto University", country: "Finland", flag: "🇫🇮",
    focus: "Advanced materials / sustainability / innovation", tier: "reach", culture: "informal", status: "not_sent", notes: "",
    cityBrief: "Espoo (Helsinki) · Baltık Metropolü · Açık Ara Pahalı", 
    cityDetails: "Aalto Üniversitesi etrafında dev, orman ve göllerle iç içe bir İskandinav cennetidir. İsveç-Finlandiya tasarımı, harika mimari ve öğrenci dernekleri üzerinden olağanüstü organizasyonlar sağlar. Sauna, kış yüzmesi ve sıfır stres üzerine kurulu bir toplumdur fakat finansal planlaması hayati derece zordur. Yaşam giderleri ve alkol/dışarıda yemek maliyetleri kıta Avrupası ortalamasının iki katına kadar çıkabilir. Üniversite destekli ucuz konutlar en büyük avantajdır.", 
    emails: [{ label: "Kimya Müh. Gelen Öğrenci", address: "incoming-chem@aalto.fi" }, { label: "Müh. Bölümü", address: "exchanges-eng@aalto.fi" }],
    angle: "Aalto values innovation & cross-disciplinary work. Lead with Material Advantage founding + Solar Team + Erasmus experience.",
  },
  // ─── LITHUANIA ─────────────────────────────────────────────────────────────
  {
    id: 18, name: "Vilniaus universitetas – Fizikos fakultetas", country: "Lithuania", flag: "🇱🇹",
    focus: "Physics of materials", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Vilnius · Genç Başkent · Uygun", 
    cityDetails: "Sovyet geçmişinden sıyrılmış, devasa yatırımlarla siber güvenlik, yazılım ve mühendislik merkezine dönüşen tarihi ve kompakt bir başkenttir. Hızlı ve çok güvenilir dijital/internet altyapısına sahiptir. Fiyatlar hala Batı ve İskandinavya düzeyinin çok altındadır. Erasmus+ öğrencilerine oldukça hitap eden bol kafesi, yeşili yüksek ortamı ile bütçe sarsmayan, konforlu bir akademik deneyim sağlar (Kira 350-550 Euro).", 
    emails: [{ label: "Erasmus Staj Koor.", address: "marta.adomaityte@ff.vu.lt" }],
    angle: "Electrical/magnetic/optical properties, physical properties of materials coursework. SEM/XRD experience.",
  },
  // ─── POLAND ────────────────────────────────────────────────────────────────
  {
    id: 19, name: "Polish Academy of Sciences", country: "Poland", flag: "🇵🇱",
    focus: "Advanced materials research", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Varşova / Akademik Merkez · Metropol · Ekonomik/Uygun", 
    cityDetails: "Polonya Bilimler Akademisi'nin (PAN) de merkezinin bulunduğu başkent (ve diğer enstitü noktaları) son dönemin dev araştırma sıçramasını yaşatmaktadır. Çok canlı gece hayatı, güler yüzlü ve dışbükey bir genç nesle sahiptir. Yaşam, market, ulaşım kalemleri Almanya'ya veya İspanya'nın zengin bölgelerine göre çok çok ekonomiktir, rahatça para yetirebileceğiniz öğrenci/Araştırmacı cennetidir.", 
    emails: [{ label: "Uluslararası İşbirliği", address: "bwz@pan.pl" }],
    angle: "Research institute angle. Strong characterization skills (SEM, EDX, XRD), composite background, prior Erasmus in Slovakia shows regional adaptability.",
  },
  {
    id: 20, name: "Silesian University of Technology", country: "Poland", flag: "🇵🇱",
    focus: "Materials engineering / metallurgy", tier: "safe", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Gliwice / Silesia · Endüstri Bölgesi · Çok Uygun", 
    cityDetails: "Polonya'nın ağır sanayi, mühendislik, kömür/maden ve malzeme geçmişinin başkentlerinden sayılan Silezya bölgesinde yer alır. Turistik kaygılar gütmez; tamamen öğrenci kültürü, üretim ve araştırma kampüsleri vardır. Şehrin mimarisi zaman zaman gri veya donuk gelebilir, ancak konaklama ve yemek masrafları Türk Lirası endeksine bile çok yakınsayan inanılmaz uygunluktadır.", 
    emails: [{ label: "Hareketlilik Ofisi", address: "mobility@polsl.pl" }, { label: "Erasmus Koor.", address: "jacek.pradela@polsl.pl" }],
    angle: "Metallic materials, phase diagrams, mechanical behavior. Strong match with their metallurgy focus.",
  },
  {
    id: 21, name: "West Pomeranian University of Technology Szczecin", country: "Poland", flag: "🇵🇱",
    focus: "Materials / polymer / composites", tier: "safe", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Szczecin · Alman Sınırı · Çok Uygun", 
    cityDetails: "Oder nehri üzerinden tarihi bir liman kenti. Berlin'e sadece 2 saatlik kısa tren rotası olması, 'Polonya'nın Alman yakası' olmasını sağlar. Doğası güzel, sessiz, turist istilalarından uzak bir şehirdir. Üniversite (ZUT) yurdu ve konaklama masrafları aşırı düşük fiyatlarda seyrettiğinden tasarruflu ve Berlin'i sık ziyaret edebileceğiniz bir öğrenci dinamiği kurabilirsiniz.", 
    emails: [{ label: "Gelen Öğrenciler", address: "incoming@zut.edu.pl" }, { label: "Erasmus Koor.", address: "international@zut.edu.pl" }],
    angle: "Polymer processing, composite manufacturing, injection moulding. Very practical match.",
  },
  // ─── PORTUGAL ──────────────────────────────────────────────────────────────
  {
    id: 22, name: "CICECO – Aveiro Institute of Materials", country: "Portugal", flag: "🇵🇹",
    focus: "Functional & structural materials research", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Aveiro · Okyanus Şehri · Son Derece Uygun", 
    cityDetails: "Kanallarından ötürü Portekiz'in Venedik'i diye tasvir edilse de aslında teknoloji ve muhteşem kampüs altyapısı (CICECO) ile modern bir yüzü vardır. Çok yoğun bir öğrenci akışına sahiptir çünkü iklim fantastik, dalga sörfü yakın, insanlar Akdeniz esintisiyle çok sıcak ve yardımseverdir. Ayrıca Lizbon ve Porto'ya kıyasla her şey (yiyecek, içecek, kira) tam anlamıyla bütçe dostudur.", 
    emails: [{ label: "CICECO Genel", address: "ciceco@ua.pt" }, { label: "Prof. Ferreira (Seramik-Kompozit)", address: "jmf@ua.pt" }],
    angle: "World-class research institute. Lead with characterization skills, remediation tech (Bratislava AA), and academic reference from Prof. Ayas.",
  },
  // ─── SLOVAKIA ──────────────────────────────────────────────────────────────
  {
    id: 23, name: "Institute of Inorganic Chemistry", country: "Slovakia", flag: "🇸🇰",
    focus: "Inorganic chemistry / ceramics", tier: "target", culture: "formal", status: "not_sent", notes: "",
    cityBrief: "Bratislava · Başkent · Önceden Keşfedilmiş, Uygun", 
    cityDetails: "Avrupa'nın merkezi, Viyana'nın yan komşusu ve zaten önceden yaşadığınız bir kent. Tuna Nehri'nin kıyısındaki rahat ritmi, Orta Avrupa kültürüne uyumluluğu biliniyor. Slovak Akademisi (SAV) yüksek bütçeli modern cihaz yatırımlarıyla çok prestijlidir. Önceden entegre olunduğu için öğrenci evini/odasını bulmak kolaylaşır, Batı metropollerine kıyasla maddi sıkıntı minimum düzeydedir.", 
    emails: [{ label: "Eğitim Sekreteri", address: "blanka.kubikova@savba.sk" }, { label: "Enstitü Genel", address: "uachsekr@savba.sk" }],
    angle: "STRONGEST CARD: Already studied in Slovakia (Bratislava). Familiar with culture/language environment. Ceramic processing, inorganic chemistry background.",
  },
  // ─── CZECH REPUBLIC ────────────────────────────────────────────────────────
  {
    id: 24, name: "CEITEC – Central European Institute of Technology", country: "Czech Republic", flag: "🇨🇿",
    focus: "Nanotechnology / advanced materials research", tier: "reach", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Brno · Teknik Öğrenci Şehri · Orta/Uygun", 
    cityDetails: "Güney Moravya'nın merkezi ve Çekya'nın teknoloji/ar-ge lokomotifidir (CEITEC devasa bir bütçeyle buradadır). Turistik Prag yerine öğrencilerin asıl hakim olduğu, mükemmel kafelerin, butik biraevlerinin yer aldığı, yerli halkın araştırmaya/eğitime çok önem verdiği enerjik bir yerdir. Ev fiyatları Prag'dan daha ulaşılabilirdir, modern laboratuvar altyapısı olağanüstüdür.", 
    emails: [{ label: "Araştırma Hareketliliği", address: "mobility@ceitec.muni.cz" }, { label: "Genel", address: "info@ceitec.cz" }, { label: "Prof. Trunec (İleri Seramikler)", address: "martin.trunec@ceitec.vutbr.cz" }, { label: "Dr. Kachlík (Çok Fonk. Ser.)", address: "martin.kachlik@ceitec.vutbr.cz" }],
    angle: "Top research center. Advanced Materials AA (Bratislava), characterization techniques, non-crystalline materials. Strong academic angle.",
  },
  {
    id: 25, name: "University of Pardubice", country: "Czech Republic", flag: "🇨🇿",
    focus: "Materials chemistry / polymer science", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Pardubice · İlçe/Küçük Şehir · Çok Uygun", 
    cityDetails: "Tarihi 19. yüzyıl kimya endüstrisine dayanan, Prag'a çok pratik bir tren (1 saat) mesafesinde sessiz ve estetik bir şehirdir. Birçok öğrenci Prag yerine daha konsantre bir alanda staj / eğitim yapmak için burayı seçer. Şehirde yabancı hissetmek zor, kalabalık derdi sıfırdır. Üniversite yurtları (kolejler) ise Doğu Avrupa şartlarındaki en uygun (Aylık 150 - 250 Euro) ve makul sistemlerdendir.", 
    emails: [{ label: "Hareketlilik Merkezi", address: "mobility@upce.cz" }, { label: "Gelen Öğrenciler", address: "martina.votoupalova@upce.cz" }],
    angle: "Polymer chemistry, processing, non-crystalline materials. Good acceptance odds.",
  },
  // ─── ITALY ─────────────────────────────────────────────────────────────────
  {
    id: 26, name: "Libera Università di Bolzano", country: "Italy", flag: "🇮🇹",
    focus: "Materials engineering / multilingual environment", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Bolzano / Bozen · Alpler (Dolomitler) · Aşırı Pahalı", 
    cityDetails: "İtalya siyasi haritasında yer alsa da kültürel ve ekonomik olarak İsviçre-Avusturya'ya (Güney Tirol) tam entegredir. Tüm eğitim ve sokak hayatı üç dillidir (İngilizce/İtalyanca/Almanca) ve inanılmaz bir vizyon katar. Toplum katı, düzenli ve elitisttir. Muhteşem Alpler manzarası büyüleyicidir ancak hayat, kira, yemek fiyatları, bir öğrenciye İtalya'nın geri kalanının 2-3 katı harcama gerektiren bir duvar örer (800-1300 Euro).", 
    emails: [{ label: "Uluslararası İlişkiler", address: "international.relations@unibz.it" }, { label: "Kariyer Servisi", address: "careerservice@unibz.it" }],
    angle: "Trilingual university (Italian/German/English) — unique environment. Materials engineering, characterization, Erasmus background very valued here.",
  },
  {
    id: 27, name: "Politecnico di Torino", country: "Italy", flag: "🇮🇹",
    focus: "Materials science & engineering / aerospace composites", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Torino · Metropol / Endüstri · İtalya İçin Uygun", 
    cityDetails: "Kuzey İtalya endüstrisinin (FIAT ve havacılık firmalarının) devasa ve klasik başkentidir. Floransa, Milano veya Roma'da bütçeniz erir, ancak Torino öğrenci refahı ve kiralama piyasası açısından büyükşehir klasmanında olağanüstü insaflı kalmış bir şehirdir. Gece hayatı, kafeler ve dev meydanlar İtalyan coşkusunu tamamen hissettirir, üstelik kompozit sektöründe akademik bağları çok güçlüdür.", 
    emails: [{ label: "Gelen Öğrenciler", address: "incoming.students@polito.it" }, { label: "International Relations", address: "international.relations@polito.it" }, { label: "Prof. Carrera (Kompozit/Aerosp.)", address: "erasmo.carrera@polito.it" }, { label: "Prof. Ciardiello (Kompozit Test)", address: "raffaele.ciardiello@polito.it" }, { label: "Prof. Romeo (Hav. Yapılar)", address: "giulio.romeo@polito.it" }],
    angle: "Strong composite + aerospace materials tradition. ESTU Solar Team composite work directly applicable. One of Italy's top technical universities.",
  },
  {
    id: 28, name: "Universita Degli Studi Di Padova", country: "Italy", flag: "🇮🇹",
    focus: "Advanced materials / ceramics / biomaterials", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Padova · Tarihi Öğrenci Şehri · Orta", 
    cityDetails: "Venedik'e (trenle 30 dk) çok yakın, İtalya'nın ve Avrupa'nın en tarihi akademik merkezlerinden biridir (Galileo'nun kürsüsü buradadır). Bisiklet şehridir, nüfusun inanılmaz büyük bölümü ya profesör ya araştırmacı ya da değişim öğrencisidir. Fakat inanılmaz yoğunluk zamanla kiralık oda piyasasında (500-800 Euro) açık yaratmıştır; yani kalacak yer bulma süreci rekabetli olabilir.", 
    emails: [{ label: "Erasmus Gelen", address: "erasmus.incoming@unipd.it" }, { label: "Erasmus Genel", address: "erasmus@unipd.it" }, { label: "Prof. Colombo (CerAMglass Grubu)", address: "paolo.colombo@unipd.it" }, { label: "Prof. Bernardo (Cam-Seramik)", address: "enrico.bernardo@unipd.it" }],
    angle: "Excellent research output. Ceramic processing, phase diagrams, SEM/EDX characterization. One of Europe's oldest universities — academic framing strong here.",
  },
  {
    id: 29, name: "University of Trento", country: "Italy", flag: "🇮🇹",
    focus: "Composite materials / structural materials", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Trento · Dağlar ve Kalite · Orta/Pahalı", 
    cityDetails: "Kuzey İtalya'da küçük yüzölçümlü ancak dev bir prestije sahip 'Yaşam Kalitesi Endeksleri'nin her yıl şampiyonu olan tertemiz bir dağ şehridir. Kompozit ve malzeme alanında olağanüstü bir mühendislik geleneğine (Formula 1 vb. için malzeme arge) sahiptir. Refah yüksek olduğundan yiyecek ve özellikle kiralar bir miktar can yakıcı olabilir ancak suç oranı ve güvenlik sorunları sıfıra yakındır.", 
    emails: [{ label: "Müh. Hareketlilik", address: "mobility-st@unitn.it" }, { label: "Kariyer / Staj", address: "jobguidance@unitn.it" }, { label: "Prof. Dorigato (Polimer/Komp.)", address: "andrea.dorigato@unitn.it" }, { label: "Prof. Pegoretti (Kompozit)", address: "alessandro.pegoretti@unitn.it" }, { label: "Dr. Fredi (Akıllı Komp.)", address: "giulia.fredi@unitn.it" }],
    angle: "Known for composite materials research. Vacuum infusion experience from ESTU Solar Team is a direct match. Mechanical behavior coursework relevant.",
  },
  {
    id: 30, name: "UNIMORE – Dipartimento di Ingegneria Enzo Ferrari", country: "Italy", flag: "🇮🇹",
    focus: "Materials for motorsport / mechanical engineering", tier: "reach", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Modena · Lüks, Motor, Lezzet · Orta/Pahalı", 
    cityDetails: "Enzo Ferrari'nin şehri ve Motor-Valley'in kalbi. Hem mükemmel mühendislik mirası (Maserati, Ferrari) hem de İtalya'nın en prestijli gurme kültürünü barındıran butik, sarayları ve muhteşem İtalyan meydanlarıyla kaplı zarif bir settir. Devasa metropol hengamesi bulunmaz. Özel mühendis projelerine yatkınlığı harikadır. Kiralar ve market Torino veya güneye göre biraz pahalı kalarak yüksek kalite bedeli talep edebilir.", 
    emails: [{ label: "Staj Ofisi (İng. Fak.)", address: "stage.ingegneria@unimore.it" }],
    angle: "Ferrari engineering DNA — automotive + high-performance materials. ESTU Solar Team + composite + heat treatment angle. Exciting and distinctive pitch.",
  },
  // ─── SPAIN ─────────────────────────────────────────────────────────────────
  {
    id: 31, name: "BCMaterials – Basque Center for Materials, Applications and Nanostructures", country: "Spain", flag: "🇪🇸",
    focus: "Nanomaterials / functional materials", tier: "reach", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Bilbao · Bask Bölgesi Başkenti · Orta/Pahalı", 
    cityDetails: "İspanya'nın kuzeyinde Sanayi Devrimi'nden beri finansın ve ciddi metallurji/araştırma üretiminin döndüğü Bask bölgesi merkezidir. Endülüs veya Akdeniz rahatlığı, sürekli siesta tarzından çok; daha endüstriyel, çalışkan ve gri/sürekli yağmurlu bir havası vardır. Şehrin altyapısı, dev Guggenheim Müzesi harikadır ama barınma/gece hayatı maddi açıdan Madrid standartlarına çok yakındır (Kira 500-850 Euro).", 
    emails: [{ label: "Staj & İşler", address: "jobs@bcmaterials.net" }, { label: "Genel", address: "info@bcmaterials.net" }, { label: "Prof. Wuttke (Araştırma Grubu)", address: "stefan.wuttke@bcmaterials.net" }],
    angle: "Cutting-edge research center. Advanced materials (AA Bratislava), non-crystalline materials, electrochemistry. Strong academic/research framing needed.",
  },
  {
    id: 32, name: "CSIC – Spanish National Research Council", country: "Spain", flag: "🇪🇸",
    focus: "Materials science research (broad)", tier: "reach", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Madrid (ve Çevresi) · Başkent/Metropol · Pahalı", 
    cityDetails: "İspanya ve Hispanik dünyanın 7/24 uyanık ve hareketli merkezi. Yabancılara ve yeni gelenlere kucak açan, sıcak sokakların ve müzelerin şehri. Konfor ve sosyal hayat zirvededir, ancak merkez semtlerde veya araştırma entitülerinin (CSIC) bulunduğu çevrelerde yaşamak, ulaşım veya kiralık oda bütçesi açısından yüksek seviyeli maliyet gerektirir (Oda başına 600 - 1000 Euro, yüksek rekabet).", 
    emails: [{ label: "Yabancı Araştırmacılar", address: "wit@csic.es" }, { label: "Uluslararası İlişkiler", address: "m.regueiro@csic.es" }],
    angle: "Spain's main public research body. Many sub-institutes in materials. SEM/EDX/XRD characterization + academic references are your strongest cards.",
  },
  {
    id: 33, name: "Instituto de Tecnología Cerámica", country: "Spain", flag: "🇪🇸",
    focus: "Ceramic materials / processing", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Castellón (ITC) · Kıyı / Endüstri · Çok Uygun", 
    cityDetails: "Batı Avrupa'daki Akdeniz kuşağı içerisinde öğrenciler için maliyet / eğlence optimizasyonu en yüksek yerlerden biri. Castellón hem seramik araştırma kalbi hem de kumlu, upuzun deniz kıyılarına sahip rahat bir şehirdir. Valensiya gibi dev bir merkeze sadece trenle 45 dk mesafededir. Şehirde ulaşım genelde bisiklet ve yaya olur, kiralar son derece cep dostudur (Aylık 250 - 450 Euro). Tam bir İspanyol siestası atmosferi barındırır.", 
    emails: [{ label: "ITC Genel", address: "itc@itc.uji.es" }, { label: "Araştırma Koor.", address: "javier.garcia@itc.uji.es" }],
    angle: "Ceramic processing coursework is a direct match. Raw materials & unit operations, particle size control. Very strong alignment.",
  },
  {
    id: 34, name: "Universitat Jaume I", country: "Spain", flag: "🇪🇸",
    focus: "Ceramic engineering / surface coatings", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Castellón (UJI) · Kampüs Şehri · Son Derece Uygun", 
    cityDetails: "Universitat Jaume I muazzam spor tesisleri, bahçeleri ve devasa binaları ile Amerikanvari toplu kampüs sistemine sahip dev bir ekosistemdir. Kastilyon bölgesinin ucuzluk avantajlarını burada sonuna kadar hissedersiniz. Uluslararası öğrenci etkileşimi çok yüksek olup, hava bütün yıl boyunca mükemmel (ılımıman-sıcak) seyreder. Hem malzeme öğrenip hem rahatça biriktirme yapabileceğiniz keyif odaklı bölgedir.", 
    emails: [{ label: "Erasmus Staj", address: "erasmuspractiques@uji.es" }, { label: "Gelen Öğrenci", address: "incoming@uji.es" }],
    angle: "Famous for ceramic engineering. Ceramic processing + electrochemistry + characterization techniques are all relevant here.",
  },
  {
    id: 35, name: "University of Barcelona", country: "Spain", flag: "🇪🇸",
    focus: "Materials science / physical chemistry", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Barcelona · Küresel Metropol / Turist Cenneti · Açık Ara En Pahalı", 
    cityDetails: "Katalonya'nın rüya şehri. Dünyadaki tüm start-up, fuar ve uluslararası organizasyonların kavak noktasıdır; çok farklı ve rengarenk bir hayattır. Buna karşılık, ev ve oda pazarında tam bir enflasyonist turizm baskısı hakimdir, dolandırıcılık ve kira krizleri yaşatır (oda başına 700 - 1300 Euro). Şehir çok popüler olduğu için caddeleri aşırı kalabalıktır, yan kesicilik olaylarına sık rastlanır ama çok güçlü bir vizyon ekler.", 
    emails: [{ label: "Erasmus Genel", address: "erasmus@ub.edu" }, { label: "Hareketlilik Ofisi", address: "ompi@ub.edu" }],
    angle: "Broad materials program. Strong academic environment. Characterization skills + Erasmus mobility record will stand out.",
  },
  {
    id: 36, name: "AKCOAT Recubrimientos Quimicos Especializados", country: "Spain", flag: "🇪🇸",
    focus: "Ceramic coatings / industrial surface treatments", tier: "target", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Castellón Havzası / Valensiya Bölgesi · Endüstri Kasabası · Uygun", 
    cityDetails: "AKCOAT gibi dev tesisler tam anlamıyla sanayi / fabrika bölgelerinde yer alır. Castellón kent merkezine arabayla veya yerel taşıtlarla kısmen gidilip gelinir. Akdeniz kırsal hissi yaşarsınız. Buradaki iş deneyimleri kesinlikle Avrupa endüstriyel rutini öğretir fakat iş çıkışında yapay veya dev eğlence zincirleri bulamazsınız; lokal İspanyol tapas barları ile samimi hayat hakimdir. Kira oldukça uygundur.", 
    emails: [{ label: "Seramik Bölümü", address: "ceramic@akcoat.com" }, { label: "Satış / Genel", address: "sales@akcoat.com" }],
    angle: "Industry angle: ceramic processing, quality control, process optimization. Anot Plastic internship shows hands-on industrial experience.",
  },
  {
    id: 37, name: "Esmaltes S.A.", country: "Spain", flag: "🇪🇸",
    focus: "Ceramic glazes / glass-ceramic materials", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Alcora / Çevresi · Fabrika Ağı Şehri · Çok Uygun", 
    cityDetails: "Seramik endüstrisinin frit, sır ve ham madde tesislerinin fabrikalarının (Esmaltes vb.) bulunduğu bu bölge, Kastilyon kıyısının hemen biraz batısında dağ/vadi içerisindedir. Şehir hayatından çok uzak, tam teşekküllü üretim/operasyon kasabası mantığındadır. Öğrenciler ve stajyerler eğlenceleri genelde otoyol aracılığıyla ana merkeze ya da sahil bölgelerine inerek halleder. Tasarruf en büyük kazancı olur.", 
    emails: [{ label: "Genel", address: "info@esmaltes.com" }],
    angle: "Ceramic processing, raw materials & unit operations, non-crystalline/glassy materials coursework. Good practical match.",
  },
  {
    id: 38, name: "Aditivos Cerámicos", country: "Spain", flag: "🇪🇸",
    focus: "Ceramic additives / powder processing", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Castellón / Onda Yöresi · Ağır Endüstri · Çok Uygun", 
    cityDetails: "Avrupa porselen/seramik endüstrisinin toz ve birim işlem yükünü çeken bu lokasyonlar turizm haricidir. Bu sanayi vadisi üzerinde yer alan İspanyol köyleri her şeye rağmen çok güvenli, akşamüstleri sakin kahveciler ve tapaslar sunar. Buradaki süreçleriniz ağır endüstri tecrübesi olarak kariyerinize işlerken barınma (300-450 Euro) size son derece ferah bir bütçe sağlar.", 
    emails: [{ label: "Ticari / Genel", address: "comercial@aditivosceramicos.com" }],
    angle: "Particle size control, raw materials processing, ceramic processing coursework. Industry internship experience adds practical credibility.",
  },
  {
    id: 39, name: "Universidad CEU San Pablo", country: "Spain", flag: "🇪🇸",
    focus: "Materials science / biomaterials", tier: "safe", culture: "semi-formal", status: "not_sent", notes: "",
    cityBrief: "Madrid · Lüks Başkent Ortamı · Pahalı", 
    cityDetails: "Avrupa'nın en çok gece hayatı ve sosyal park dinamiği barındıran büyük kentinde prestijli bir özel üniversite deneyimi. CEU gibi kampüsler şehre ciddi para ve hareket kazandırır. Başkent olması hem müzeye hem operaya hem de dev araştırma fonlarına kapı açar ancak metro ağı ve barınma (kaliteli bir oda 700-1100 Euro) her zaman harcama merkezli bir hayat kurgulanmasına neden olur.", 
    emails: [{ label: "Erasmus", address: "erasmus@ceu.es" }, { label: "Uluslararası Ofis", address: "international.office@ceu.es" }],
    angle: "Broad materials background. Academic environment. Erasmus profile and reference letters are strong differentiators here.",
  },
  // ─── SWEDEN ────────────────────────────────────────────────────────────────
  {
    id: 40, name: "Chalmers University of Technology", country: "Sweden", flag: "🇸🇪",
    focus: "Advanced materials / sustainability / composites", tier: "reach", culture: "informal", status: "not_sent", notes: "",
    cityBrief: "Göteborg · İskandinav Sanayi Metropolü · Pahalı", 
    cityDetails: "İsveç'in Volvo gibi şirketlere ev sahipliği yapan ağır teknoloji ve İskandinav sanayi kentidir. Ulaşım (bisiklet ve tramvay), organize yaşam ve şehir dizaynı olağanüstüdür ancak Batı Avrupalı öğrenciler iklimin ve sosyalleşme formlarının soğukluğundan çekinebilir. Sürdürülebilirlik araştırması en tepe noktadadır ancak yaşamsal market gıda, kira bütçesi İsveç standartlarında pahalıdır (800-1350 Euro aylık gider minimum).", 
    emails: [{ label: "Erasmus Staj Koor.", address: "linn.roldin@chalmers.se" }, { label: "Öğrenci Değişimi", address: "studentexchange@chalmers.se" }],
    angle: "World-class. Composite + sustainability focus. ESTU Solar Team + Material Advantage + Erasmus track = strong innovation story. Informal tone works here.",
  },
  {
    id: 41, name: "KTH Royal Institute of Technology", country: "Sweden", flag: "🇸🇪",
    focus: "Materials science / nanotechnology / energy materials", tier: "reach", culture: "informal", status: "not_sent", notes: "",
    cityBrief: "Stockholm · Avrupa Estetik Zirvesi · Uç Nokta Pahalı", 
    cityDetails: "Adalar ve su yolları üzerine inşa edilmiş muhteşem mimarili krallık başkenti. İsveç refahının, doğa saygısının ve temiz enerji laboratuvarlarının tam kalesidir. Kültürel dinginlik müthiştir. Fakat İsveç kronundaki her gider, Orta Avrupadan gelenler için bile pahalı kabul edilir. Yalnızca barınma kalitesi için (800 - 1500 Euro) değil hizmet ve gıda sektörü için bile sağlam bir bütçe veya bursa ihtiyaç uyandırır.", 
    emails: [{ label: "Kimya/Biyoteknoloji Ulusl.", address: "international@cbh.kth.se" }, { label: "Mühendislik Bilimleri", address: "international@sci.kth.se" }, { label: "Genel Değişim", address: "exchangestudies@kth.se" }, { label: "Prof. Toprak (Nanokimya Gr.)", address: "toprak@kth.se" }, { label: "Böl. Genel (Malzeme Bil.)", address: "inst@mse.kth.se" }],
    angle: "Top Scandinavian tech university. Electrochemistry, non-crystalline materials, advanced materials (AA Bratislava). Strong academic pitch needed.",
  },
];

const STATUS_CONFIG = {
  not_sent: { label: "Gönderilmedi", color: "#64748b", bg: "#1e293b" },
  sent: { label: "Gönderildi", color: "#f59e0b", bg: "#292524" },
  replied: { label: "Yanıt Var", color: "#22c55e", bg: "#14291f" },
  rejected: { label: "Reddedildi", color: "#ef4444", bg: "#291414" },
  accepted: { label: "Kabul!", color: "#a855f7", bg: "#1e1229" },
};

const TIER_CONFIG = {
  reach: { label: "Reach", color: "#f43f5e" },
  target: { label: "Target", color: "#f59e0b" },
  safe: { label: "Safe", color: "#22c55e" },
};

function generateEmail(uni) {
  const isGerman = uni.country === "Germany";
  const isInformal = uni.culture === "informal";
  const isSlovakia = uni.country === "Slovakia";
  const isItaly = uni.country === "Italy";
  const isSpain = uni.country === "Spain";
  const isSweden = uni.country === "Sweden";

  const opening = isGerman ? "Sehr geehrte Damen und Herren,"
    : isInformal ? "Dear Research Team,"
      : "Dear Sir/Madam,";

  const contextNote = isSlovakia
    ? " Having recently completed an Erasmus exchange at Slovak University of Technology in Bratislava, I am already familiar with the academic and cultural environment of the region."
    : isItaly
      ? " Italy's materials research tradition — particularly in ceramics, composites, and functional materials — aligns directly with my academic focus, and I am eager to contribute to and learn from your research environment."
      : isSpain
        ? " Spain's strong tradition in ceramic engineering, functional coatings, and materials characterization aligns closely with my coursework and practical experience."
        : isSweden
          ? " I am drawn to Scandinavia's emphasis on sustainability-driven materials research, which connects well with my experience in composite manufacturing for solar and electric vehicles at ESTU Solar Team."
          : isGerman
            ? " I am highly motivated by the rigour that characterises German research institutions, and I am confident my practical laboratory background aligns with your working standards."
            : "";

  const subject = `Erasmus Internship Application – Materials Science & Engineering – Onur Doğan`;

  const body = `${opening}

I am writing to express my strong interest in completing an Erasmus internship at ${uni.name}. My name is Onur Doğan, and I am a 4th-year Materials Science and Engineering student at Eskişehir Technical University, Turkey, with Erasmus exchange experience at Slovak University of Technology in Bratislava (February–July 2025).

My academic background covers: materials characterization (SEM, EDX, XRD, light microscopy), composite manufacturing via vacuum infusion, polymer and ceramic processing, phase diagram analysis, electrochemistry, and heat treatment. During my Erasmus exchange, I completed advanced coursework in Advanced Materials and Remediation Technologies.${contextNote}

I am particularly interested in ${uni.focus}, which aligns with my experience in ${uni.angle.split(".")[0].toLowerCase()}.

I am a motivated, hands-on learner with demonstrated ability to work in international academic environments. Two reference letters are available from Assoc. Prof. Dr. Erhan AYAS (Eskişehir Technical University) and Patrik Tomanovic (Slovak Technical University / Eaton Corporation).

Please find attached my CV, transcript, language proficiency document (B2 English – CEFR), and reference letters. I would be glad to discuss any available internship opportunity at your convenience.

Thank you sincerely for your consideration.

Best regards,
Onur Doğan
Materials Science and Engineering, 4th Year
Eskişehir Technical University, Turkey
📧 doganonur2626@gmail.com
📱 +90 542 524 6684
🔗 linkedin.com/in/onurdoganfr`;

  return { subject, body };
}

function generateMotivationLetter(uni) {
  const isSlovakia = uni.country === "Slovakia";
  const isGerman = uni.country === "Germany";
  const isItaly = uni.country === "Italy";
  const isSweden = uni.country === "Sweden";
  const isSpain = uni.country === "Spain";

  const countryParagraph = isSlovakia
    ? "My prior Erasmus semester in Bratislava has given me direct familiarity with the Slovak academic environment and an established network in the region. I already know how to navigate the system, settle quickly, and focus on contributing from day one — eliminating the usual adaptation period that most incoming students face."
    : isGerman
      ? "German research institutions are known for their precision, structured workflows, and high technical standards — all values I have been trained to embrace. My academic advisor, Assoc. Prof. Dr. Erhan AYAS, specifically commended my attention to detail in characterization work (XRD, SEM, EDX, light microscopy), and I am eager to apply that rigour in your environment."
      : isItaly
        ? "Italy's research tradition in materials science — spanning ceramics, composites, and functional engineering materials — is one of the most distinguished in Europe. I am drawn to this tradition and motivated to contribute to it. My coursework in ceramic processing, characterization techniques, and polymer science maps directly onto the research areas active in Italian materials institutes."
        : isSweden
          ? "What particularly draws me to Sweden's research environment is the integration of sustainability thinking into materials science — whether in lightweight composites for transport, energy materials, or functional surfaces. My work with ESTU Solar Team building composite parts for solar and electric vehicles places me naturally in this intersection, and I am eager to develop it further in your research group."
          : isSpain
            ? "Spain's materials science community — particularly in ceramics, surface technologies, and functional coatings — is a natural destination for my profile. My coursework in ceramic processing, particle size control mechanisms, and electrochemistry, combined with hands-on industrial experience at Anot Plastic and Mold, gives me both the theoretical background and the practical instincts to contribute effectively."
            : "I have carefully reviewed the research focus of your institution and am confident that my background offers a meaningful contribution — not merely a passive learning experience.";

  return `Dear Admissions / Research Team at ${uni.name},

I am Onur Doğan, a fourth-year Materials Science and Engineering student at Eskişehir Technical University (ESTU), Turkey. I am writing to apply for a research internship position at ${uni.name} through the Erasmus+ program. Having already completed one Erasmus exchange at Slovak University of Technology in Bratislava (February–July 2025), I have first-hand experience navigating international academic environments and delivering results in a cross-cultural context.

${uni.name}'s work in ${uni.focus} directly resonates with the direction I have been building throughout my degree. ${uni.angle} ${countryParagraph}

My hands-on experience spans composite part manufacturing using the vacuum infusion method (ESTU Solar Team), structural optimization for both solar and battery-powered vehicles, and materials characterization using SEM, EDX, XRD, and light microscopy — skills specifically highlighted by my academic advisor, Assoc. Prof. Dr. Erhan AYAS, in his reference letter. During my Erasmus semester in Bratislava, I completed advanced coursework in Advanced Materials, Remediation Technologies, Statistical Methods of Quality Control, and Hazardous Materials. This demonstrates that I perform at a high level when placed in a demanding international academic environment.

My industrial internship at Anot Plastic and Mold gave me hands-on exposure to injection moulding, process optimization, and quality control — bridging the gap between theory and production reality. I am also a founding member of Material Advantage Turkey — the first chapter of the American Ceramic Society's student program in Turkey. This reflects my genuine commitment to the materials science discipline, beyond coursework alone.

I want to contribute to real research work — supporting characterization campaigns, sample preparation, experimental design, or literature analysis. I am disciplined, detail-oriented, and comfortable in structured international teams. I am available for any internship period that fits your research calendar. Enclosed: CV, academic transcript, B2 English certificate (CEFR), and two reference letters (Assoc. Prof. Dr. Erhan AYAS, Eskişehir Technical University; Patrik Tomanovic, Slovak Technical University / Eaton Corporation). I welcome the opportunity to discuss how I can contribute to your group.

Yours faithfully,
Onur Doğan
Eskişehir Technical University — Materials Science and Engineering
doganonur2626@gmail.com | +90 542 524 6684 | linkedin.com/in/onurdoganfr`;
}

export default function ErasmusOutreach() {
  const [unis, setUnis] = useState(() => {
    const saved = localStorage.getItem("erasmus_unis");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge user state (status, notes, customLetter) onto the freshest UNIVERSITIES structure
        return UNIVERSITIES.map(u => {
          const matchingSaved = parsed.find(s => s.id === u.id);
          if (matchingSaved) {
            return {
              ...u,
              status: matchingSaved.status,
              notes: matchingSaved.notes,
              customLetter: matchingSaved.customLetter
            };
          }
          return u;
        });
      } catch (e) {
        console.error("Local storage hatası", e);
        return UNIVERSITIES;
      }
    }
    return UNIVERSITIES;
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("erasmus_theme");
    if (saved !== null) {
      return JSON.parse(saved);
    }
    return true; // varsayılan
  });

  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const [activeTab, setActiveTab] = useState("email");

  useEffect(() => {
    localStorage.setItem("erasmus_unis", JSON.stringify(unis));
  }, [unis]);

  useEffect(() => {
    localStorage.setItem("erasmus_theme", JSON.stringify(darkMode));
  }, [darkMode]);

  const th = darkMode ? {
    bg: "#090912", bg2: "#0d0d18", bg3: "#0f0f1a", bg4: "#1a1a2a",
    border: "#2a2a3a", text: "#e2e0da", textMuted: "#555", textSub: "#888",
    accent: "#4f46e5", headerBg: "linear-gradient(135deg,#0f0f1a 0%,#1a0f2e 50%,#0f1a0f 100%)",
    cardBg: "#0d0d18", copyBtn: "#1a1a2a", emailLink: "#7c6fd6",
  } : {
    bg: "#f4f4f0", bg2: "#ebebeb", bg3: "#ffffff", bg4: "#e0e0e0",
    border: "#d0d0d8", text: "#1a1a2a", textMuted: "#888", textSub: "#555",
    accent: "#4f46e5", headerBg: "linear-gradient(135deg,#eef2ff 0%,#faf5ff 50%,#f0fdf4 100%)",
    cardBg: "#ffffff", copyBtn: "#e8e8f0", emailLink: "#4f46e5",
  };

  const filtered = unis.filter((u) => {
    const matchFilter =
      filter === "all" ||
      u.status === filter ||
      u.tier === filter ||
      u.country === filter;
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.country.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = {
    total: unis.length,
    not_sent: unis.filter((u) => u.status === "not_sent").length,
    sent: unis.filter((u) => u.status === "sent").length,
    replied: unis.filter((u) => u.status === "replied").length,
    accepted: unis.filter((u) => u.status === "accepted").length,
  };

  const countries = [...new Set(unis.map((u) => u.country))].sort();

  const updateStatus = (id, status) => {
    setUnis((p) => p.map((u) => (u.id === id ? { ...u, status } : u)));
    if (selected?.id === id) setSelected((s) => ({ ...s, status }));
  };
  const updateNotes = (id, notes) => {
    setUnis((p) => p.map((u) => (u.id === id ? { ...u, notes } : u)));
    if (selected?.id === id) setSelected((s) => ({ ...s, notes }));
  };
  const updateCustomLetter = (id, letterText) => {
    setUnis((p) => p.map((u) => (u.id === id ? { ...u, customLetter: letterText } : u)));
    if (selected?.id === id) setSelected((s) => ({ ...s, customLetter: letterText }));
  };

  const copy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  const downloadPdf = (uni, letterText) => {
    // Convert **bold** markdown to <strong> tags
    const htmlBody = letterText
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .split("\n")
      .map((line) =>
        line.trim() === ""
          ? "<br />"
          : `<p>${line}</p>`
      )
      .join("");

    // Safe filename from university name
    const safeName = uni.name.replace(/[^a-zA-Z0-9]/g, "_").slice(0, 50);
    const filename = `MotivationLetter_OnurDogan_${safeName}.pdf`;

    const win = window.open("", "_blank");
    win.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>${filename}</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: Arial, sans-serif;
            font-size: 10pt;
            line-height: 1.5;
            color: #000;
            background: #fff;
            padding: 2.5cm;
            max-width: 21cm;
            margin: 0 auto;
          }
          p { margin-bottom: 0; min-height: 1em; }
          strong { font-weight: bold; }
          @media print {
            body { padding: 2.5cm !important; margin: 0 !important; max-width: none; width: 100%; }
            @page { size: auto; margin: 0mm; }
          }
        </style>
      </head>
      <body>
        ${htmlBody}
        <script>
          window.onload = function() {
            document.title = "${filename}";
            window.print();
          };
        <\/script>
      </body>
      </html>
    `);
    win.document.close();
  };

  const emailData = selected ? generateEmail(selected) : null;
  const letterData = selected ? (selected.customLetter ?? generateMotivationLetter(selected)) : null;

  /* ── colour helpers ─────────────────────────────────────────────────────── */
  const S = STATUS_CONFIG;
  const T = TIER_CONFIG;

  return (
    <div style={{ fontFamily: "'Georgia',serif", background: th.bg, minHeight: "100vh", color: th.text, transition: "background .3s, color .3s" }}>

      {/* ── HEADER ──────────────────────────────────────────────────────────── */}
      <div style={{
        background: th.headerBg,
        borderBottom: "1px solid " + th.border, padding: "20px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px",
      }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "4px", color: th.accent, textTransform: "uppercase", marginBottom: "3px", opacity: .7 }}>
            Erasmus+ Internship Outreach System
          </div>
          <div style={{ fontSize: "20px", fontWeight: "700", color: th.text }}>
            Onur Doğan — Materials Science & Engineering
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ fontSize: "12px", color: th.textMuted, textAlign: "right" }}>
            📧 doganonur2626@gmail.com<br />🔗 linkedin.com/in/onurdoganfr
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Aydınlık Mod" : "Karanlık Mod"}
            style={{
              padding: "8px 14px", border: "1px solid " + th.border,
              borderRadius: "8px", background: th.copyBtn, color: th.text,
              cursor: "pointer", fontSize: "16px", lineHeight: 1,
              transition: "all .2s",
            }}
          >{darkMode ? "☀️" : "🌙"}</button>
        </div>
      </div>

      {/* ── STATS ───────────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: "1px", background: th.bg4, borderBottom: "1px solid " + th.border, flexWrap: "wrap" }}>
        {[
          { label: "Toplam", value: stats.total, color: th.accent },
          { label: "Bekliyor", value: stats.not_sent, color: "#64748b" },
          { label: "Gönderildi", value: stats.sent, color: "#f59e0b" },
          { label: "Yanıt", value: stats.replied, color: "#22c55e" },
          { label: "Kabul", value: stats.accepted, color: "#a855f7" },
        ].map((s) => (
          <div key={s.label} style={{
            flex: "1", minWidth: "90px", padding: "14px 20px",
            background: th.bg2, textAlign: "center", borderRight: "1px solid " + th.border,
          }}>
            <div style={{ fontSize: "26px", fontWeight: "700", color: s.color, fontFamily: "monospace" }}>{s.value}</div>
            <div style={{ fontSize: "10px", color: th.textMuted, letterSpacing: "2px", textTransform: "uppercase", marginTop: "3px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── MAIN LAYOUT ─────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", height: "calc(100vh - 170px)", overflow: "hidden" }}>

        {/* ── LEFT: LIST ──────────────────────────────────────────────────────── */}
        <div style={{
          width: selected ? "42%" : "100%", borderRight: "1px solid " + th.border,
          overflow: "auto", transition: "width .3s ease",
        }}>
          {/* filters */}
          <div style={{ padding: "14px 18px", borderBottom: "1px solid " + th.border, background: th.bg4, position: "sticky", top: 0, zIndex: 10 }}>
            <input
              placeholder="Üniversite veya ülke ara..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%", padding: "9px 13px", background: th.bg2,
                border: "1px solid " + th.border, borderRadius: "6px", color: th.text,
                fontSize: "12px", marginBottom: "8px", boxSizing: "border-box",
              }}
            />
            <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
              {["all", "not_sent", "sent", "replied", "reach", "target", "safe", ...countries].map((f) => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "3px 10px",
                  background: filter === f ? th.accent : th.bg2,
                  border: "1px solid " + (filter === f ? th.accent : th.border),
                  borderRadius: "20px", color: filter === f ? "#fff" : th.textMuted,
                  cursor: "pointer", fontSize: "10px",
                }}>
                  {f === "all" ? "Tümü" : f}
                </button>
              ))}
            </div>
          </div>

          {/* cards */}
          {filtered.map((uni, idx) => (
            <div key={uni.id} onClick={() => setSelected(selected?.id === uni.id ? null : uni)}
              style={{
                padding: "14px 18px", borderBottom: "1px solid " + th.border, cursor: "pointer",
                background: selected?.id === uni.id ? (darkMode ? "#151525" : "#e0e7ff") : idx % 2 === 0 ? th.bg2 : th.bg,
                borderLeft: "3px solid " + (selected?.id === uni.id ? th.accent : "transparent"),
                transition: "all .15s ease",
              }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1" }}>
                  <span style={{ fontSize: "18px" }}>{uni.flag}</span>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: th.text, lineHeight: "1.3" }}>{uni.name}</div>
                    <div style={{ fontSize: "10px", color: th.textMuted, marginTop: "2px" }}>{uni.country} {uni.cityBrief ? `— ${uni.cityBrief} ` : ''}— {uni.focus}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                  <span style={{
                    padding: "2px 7px", borderRadius: "4px", fontSize: "9px", fontWeight: "700", letterSpacing: "1px",
                    color: T[uni.tier].color, border: "1px solid " + T[uni.tier].color + "44", background: T[uni.tier].color + "11",
                  }}>{T[uni.tier].label}</span>
                  <span style={{
                    padding: "2px 7px", borderRadius: "4px", fontSize: "9px",
                    color: S[uni.status].color, border: "1px solid " + S[uni.status].color + "44", background: S[uni.status].bg,
                  }}>{S[uni.status].label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── RIGHT: DETAIL ───────────────────────────────────────────────────── */}
        {selected && (
          <div style={{ flex: 1, overflow: "auto", background: th.bg, display: "flex", flexDirection: "column" }}>

            {/* detail header */}
            <div style={{ padding: "18px 22px", borderBottom: "1px solid " + th.border, background: th.bg2 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "5px" }}>
                    <span style={{ fontSize: "22px" }}>{selected.flag}</span>
                    <h2 style={{ margin: 0, fontSize: "15px", color: th.text, fontWeight: "700" }}>{selected.name}</h2>
                  </div>
                  <div style={{ fontSize: "11px", color: th.textMuted }}>
                    {selected.country} · {selected.focus} · {
                      selected.culture === "formal" ? "🎩 Formal" :
                        selected.culture === "informal" ? "👋 Informal" : "🤝 Semi-formal"
                    }
                  </div>
                  {selected.emails && selected.emails.length > 0 && (
                    <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap", gap: "5px" }}>
                      {selected.emails.slice(0, 3).map((e) => (
                        <a key={e.address} href={`mailto:${e.address}`}
                          style={{
                            fontSize: "10px", color: th.emailLink, textDecoration: "none",
                            background: darkMode ? "#1a1a2a" : "#e8e8f8",
                            border: "1px solid " + (darkMode ? "#2a2a4a" : "#c8c8e8"),
                            borderRadius: "4px", padding: "2px 7px", display: "inline-flex", alignItems: "center", gap: "3px"
                          }}
                          title={e.label}>
                          ✉ {e.address}
                        </a>
                      ))}
                      {selected.emails.length > 3 && <span style={{ fontSize: "10px", color: th.textMuted, padding: "2px 6px" }}>+{selected.emails.length - 3} daha ↓</span>}
                    </div>
                  )}
                </div>
                <button onClick={() => setSelected(null)} style={{
                  padding: "5px 12px", background: "transparent", border: "1px solid " + th.border,
                  borderRadius: "6px", color: th.textMuted, cursor: "pointer", fontSize: "11px",
                }}>&#x2715; Kapat</button>
              </div>

              {/* strategy tip */}
              <div style={{
                marginTop: "10px", padding: "10px 14px",
                background: darkMode ? "#0f1020" : "#eef2ff",
                borderRadius: "7px", borderLeft: "3px solid #4f46e5",
              }}>
                <div style={{ fontSize: "9px", color: "#4f46e5", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>STRATEJİK AÇI</div>
                <div style={{ fontSize: "11px", color: darkMode ? "#a0a0c0" : "#444", lineHeight: "1.6" }}>{selected.angle}</div>
              </div>

              {/* status buttons */}
              <div style={{ marginTop: "10px", display: "flex", gap: "5px", flexWrap: "wrap", alignItems: "center" }}>
                <span style={{ fontSize: "10px", color: th.textMuted, marginRight: "4px" }}>DURUM:</span>
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                  <button key={key} onClick={() => updateStatus(selected.id, key)} style={{
                    padding: "3px 10px",
                    background: selected.status === key ? cfg.bg : "transparent",
                    border: "1px solid " + (selected.status === key ? cfg.color : th.border),
                    borderRadius: "4px", color: selected.status === key ? cfg.color : th.textMuted,
                    cursor: "pointer", fontSize: "10px",
                  }}>{cfg.label}</button>
                ))}
              </div>
            </div>

            {/* tabs */}
            <div style={{ display: "flex", borderBottom: "1px solid " + th.border, background: th.bg4 }}>
              {[
                { key: "email", label: "📧 E-mail" },
                { key: "letter", label: "📄 Motivasyon Mektubu" },
                { key: "city", label: "🏙️ Şehir & Yaşam" },
                { key: "notes", label: "📝 Notlar & Takip" },
              ].map((t) => (
                <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
                  padding: "10px 18px", background: activeTab === t.key ? th.bg : "transparent",
                  border: "none", borderBottom: "2px solid " + (activeTab === t.key ? th.accent : "transparent"),
                  color: activeTab === t.key ? th.text : th.textSub,
                  cursor: "pointer", fontSize: "12px",
                }}>{t.label}</button>
              ))}
            </div>

            {/* tab content */}
            <div style={{ flex: 1, padding: "18px 22px", overflow: "auto" }}>

              {/* EMAIL TAB */}
              {activeTab === "email" && emailData && (
                <div>
                  {/* ── ALL EMAILS LIST ── */}
                  {selected.emails && selected.emails.length > 0 && (
                    <div style={{ marginBottom: "16px" }}>
                      <div style={{ fontSize: "9px", color: th.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>ALICI MAİLLERİ</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                        {selected.emails.map((e) => (
                          <div key={e.address} style={{
                            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px",
                            padding: "7px 12px", background: th.bg3, border: "1px solid " + th.border, borderRadius: "6px",
                          }}>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <span style={{ fontSize: "10px", color: th.accent, textTransform: "uppercase", letterSpacing: "1px", marginRight: "8px" }}>{e.label}</span>
                              <a href={`mailto:${e.address}`} style={{ fontSize: "13px", color: th.emailLink, textDecoration: "none", fontFamily: "monospace", fontWeight: "600" }}>{e.address}</a>
                            </div>
                            <button onClick={() => copy(e.address, "mail_" + e.address)} style={{
                              padding: "2px 9px", background: copied === "mail_" + e.address ? "#22c55e22" : th.copyBtn,
                              border: "1px solid " + (copied === "mail_" + e.address ? "#22c55e" : th.border),
                              borderRadius: "4px", color: copied === "mail_" + e.address ? "#22c55e" : th.textSub,
                              cursor: "pointer", fontSize: "10px", whiteSpace: "nowrap", flexShrink: 0,
                            }}>{copied === "mail_" + e.address ? "✓" : "📋 Kopyala"}</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── SUBJECT ── */}
                  <div style={{ marginBottom: "14px" }}>
                    <div style={{ fontSize: "9px", color: th.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "5px" }}>KONU</div>
                    <div style={{
                      padding: "10px 14px", background: th.bg3, border: "1px solid " + th.border,
                      borderRadius: "6px", fontSize: "12px", color: th.text,
                      display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px",
                    }}>
                      <span style={{ flex: 1 }}>{emailData.subject}</span>
                      <button onClick={() => copy(emailData.subject, "subject")} style={{
                        padding: "3px 10px", background: copied === "subject" ? "#22c55e22" : th.copyBtn,
                        border: "1px solid " + (copied === "subject" ? "#22c55e" : th.border),
                        borderRadius: "4px", color: copied === "subject" ? "#22c55e" : th.textSub,
                        cursor: "pointer", fontSize: "10px", whiteSpace: "nowrap",
                      }}>{copied === "subject" ? "✓ Kopyalandı" : "Kopyala"}</button>
                    </div>
                  </div>

                  {/* ── BODY ── */}
                  <div>
                    <div style={{
                      fontSize: "9px", color: th.accent, letterSpacing: "2px", textTransform: "uppercase",
                      marginBottom: "5px", display: "flex", justifyContent: "space-between",
                    }}>
                      <span>E-MAIL İÇERİĞİ</span>
                      <button onClick={() => copy(emailData.body, "body")} style={{
                        padding: "3px 10px", background: copied === "body" ? "#22c55e22" : th.copyBtn,
                        border: "1px solid " + (copied === "body" ? "#22c55e" : th.border),
                        borderRadius: "4px", color: copied === "body" ? "#22c55e" : th.textSub,
                        cursor: "pointer", fontSize: "10px", textTransform: "none",
                      }}>{copied === "body" ? "✓ Kopyalandı" : "Tümünü Kopyala"}</button>
                    </div>
                    <pre style={{
                      padding: "14px", background: th.bg3, border: "1px solid " + th.border,
                      borderRadius: "6px", fontSize: "11px", color: darkMode ? "#b8b4a8" : "#333",
                      whiteSpace: "pre-wrap", lineHeight: "1.7", margin: 0, fontFamily: "Georgia,serif",
                    }}>{emailData.body}</pre>
                  </div>

                  <div style={{ marginTop: "14px", padding: "10px 14px", background: darkMode ? "#0f1a0f" : "#f0fdf4", borderRadius: "6px", borderLeft: "3px solid #22c55e" }}>
                    <div style={{ fontSize: "9px", color: "#22c55e", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "5px" }}>EKLER — UNUTMA</div>
                    <div style={{ fontSize: "11px", color: darkMode ? "#6b8a6b" : "#166534" }}>
                      📎 OnurDoganCV.pdf &nbsp;·&nbsp; 📎 Transcript &nbsp;·&nbsp; 📎 Language Score (B2) &nbsp;·&nbsp; 📎 Ref: Erhan AYAS &nbsp;·&nbsp; 📎 Ref: Tomanovic
                    </div>
                  </div>
                </div>
              )}

              {/* LETTER TAB */}
              {activeTab === "letter" && letterData && (
                <div>
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginBottom: "10px" }}>
                    <button onClick={() => copy(letterData, "letter")} style={{
                      padding: "7px 18px", background: copied === "letter" ? "#22c55e22" : th.copyBtn,
                      border: "1px solid " + (copied === "letter" ? "#22c55e" : th.border),
                      borderRadius: "6px", color: copied === "letter" ? "#22c55e" : th.textSub,
                      cursor: "pointer", fontSize: "11px",
                    }}>{copied === "letter" ? "✓ Kopyalandı!" : "📋 Tümünü Kopyala"}</button>
                    <button onClick={() => downloadPdf(selected, letterData)} style={{
                      padding: "7px 18px", background: darkMode ? "#1e1229" : "#fdf4ff",
                      border: "1px solid #a855f7",
                      borderRadius: "6px", color: darkMode ? "#a855f7" : "#7e22ce",
                      cursor: "pointer", fontSize: "11px",
                      display: "flex", alignItems: "center", gap: "5px",
                    }}>⬇ PDF İndir</button>
                  </div>
                  <textarea
                    value={letterData}
                    onChange={(e) => updateCustomLetter(selected.id, e.target.value)}
                    style={{
                      width: "100%", height: "450px", resize: "vertical", boxSizing: "border-box",
                      padding: "20px", background: th.bg3, border: "1px solid " + th.border,
                      borderRadius: "8px", fontSize: "12px", color: th.text,
                      lineHeight: "1.8", margin: 0, fontFamily: "Georgia,serif",
                    }}
                  />
                </div>
              )}

              {/* CITY TAB */}
              {activeTab === "city" && (
                <div>
                  <div style={{ fontSize: "9px", color: th.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>ŞEHİR VE YAŞAM BİLGİLERİ</div>

                  <div style={{ padding: "16px", background: th.bg3, border: "1px solid " + th.border, borderRadius: "8px", color: th.text, fontSize: "12px", lineHeight: "1.7", fontFamily: "Georgia,serif" }}>
                    <div style={{ marginBottom: "12px" }}>
                      <strong style={{ color: th.accent, fontSize: "14px", display: "block", marginBottom: "4px" }}>Şehir Özeti:</strong>
                      {selected.cityBrief || "Bilinmiyor"}
                    </div>
                    <div>
                      <strong style={{ color: th.accent, fontSize: "14px", display: "block", marginBottom: "4px" }}>Detaylı Bilgi:</strong>
                      <div style={{ whiteSpace: "pre-wrap" }}>
                        {selected.cityDetails || "Bu şehir veya üniversite için henüz spesifik bir yaşam bilgisi girilmemiştir. Ancak genel Erasmus araştırmalarından yola çıkarak ortalama maliyetleri ve yaşam standartlarını değerlendirebilirsiniz."}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* NOTES TAB */}
              {activeTab === "notes" && (
                <div>
                  <div style={{ fontSize: "9px", color: th.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>NOTLAR / TAKİP</div>
                  <textarea
                    value={selected.notes}
                    onChange={(e) => updateNotes(selected.id, e.target.value)}
                    placeholder="Gönderim tarihi, ilgili kişi, yanıt detayı, takip tarihi..."
                    style={{
                      width: "100%", height: "160px", padding: "14px", background: th.bg3,
                      border: "1px solid " + th.border, borderRadius: "8px", color: th.text,
                      fontSize: "12px", lineHeight: "1.7", resize: "vertical",
                      fontFamily: "Georgia,serif", boxSizing: "border-box",
                    }}
                  />

                  <div style={{ marginTop: "18px" }}>
                    <div style={{ fontSize: "9px", color: "#6b6b8a", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "8px" }}>
                      TAKİP E-MAIL (2 hafta sonra)
                    </div>
                    <pre style={{
                      padding: "14px", background: "#0f0f1a", border: "1px solid #2a2a3a",
                      borderRadius: "6px", fontSize: "11px", color: "#888",
                      whiteSpace: "pre-wrap", lineHeight: "1.7", fontFamily: "Georgia,serif",
                    }}>{`Subject: Follow-up – Erasmus Internship Application – Onur Doğan

Dear Sir/Madam,

I am writing to respectfully follow up on my internship application submitted approximately two weeks ago. I remain very interested in the opportunity to contribute to ${selected.name}'s work in ${selected.focus}.

Should you require any additional documents or information, I would be happy to provide them promptly.

Thank you again for your time and consideration.

Best regards,
Onur Doğan
doganonur2626@gmail.com | +90 542 524 6684`}</pre>
                    <button onClick={() => copy(
                      `Subject: Follow-up – Erasmus Internship Application – Onur Doğan\n\nDear Sir/Madam,\n\nI am writing to respectfully follow up on my internship application submitted approximately two weeks ago. I remain very interested in the opportunity to contribute to ${selected.name}'s work in ${selected.focus}.\n\nShould you require any additional documents or information, I would be happy to provide them promptly.\n\nThank you again for your time and consideration.\n\nBest regards,\nOnur Doğan\ndoganonur2626@gmail.com | +90 542 524 6684`,
                      "followup"
                    )} style={{
                      marginTop: "6px", padding: "5px 14px",
                      background: copied === "followup" ? "#22c55e22" : "#1a1a2a",
                      border: "1px solid " + (copied === "followup" ? "#22c55e" : "#2a2a3a"),
                      borderRadius: "4px", color: copied === "followup" ? "#22c55e" : "#666",
                      cursor: "pointer", fontSize: "10px",
                    }}>{copied === "followup" ? "✓ Kopyalandı" : "Takip Mailini Kopyala"}</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
