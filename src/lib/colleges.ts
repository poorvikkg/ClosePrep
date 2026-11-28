export type IndianEngineeringCollege = {
  name: string;
  shortName?: string;
  city: string;
  state: string;
  type?:
    | "IIT"
    | "NIT"
    | "IIIT"
    | "BITS"
    | "Autonomous / State"
    | "Private University"
    | "Government";
};

export const INDIAN_ENGINEERING_COLLEGES: IndianEngineeringCollege[] = [
  // Karnataka (VTU, Autonomous & Deemed)
  { name: "R.V. College of Engineering (RVCE)", shortName: "RVCE", city: "Bengaluru", state: "Karnataka", type: "Autonomous / State" },
  { name: "B.M.S. College of Engineering (BMSCE)", shortName: "BMSCE", city: "Bengaluru", state: "Karnataka", type: "Autonomous / State" },
  { name: "M.S. Ramaiah Institute of Technology (MSRIT)", shortName: "MSRIT / Ramaiah", city: "Bengaluru", state: "Karnataka", type: "Autonomous / State" },
  { name: "PES University (PESU)", shortName: "PESU / PESIT", city: "Bengaluru", state: "Karnataka", type: "Private University" },
  { name: "Dayananda Sagar College of Engineering (DSCE)", shortName: "DSCE", city: "Bengaluru", state: "Karnataka", type: "Autonomous / State" },
  { name: "University Visvesvaraya College of Engineering (UVCE)", shortName: "UVCE", city: "Bengaluru", state: "Karnataka", type: "Government" },
  { name: "National Institute of Engineering (NIE)", shortName: "NIE Mysore", city: "Mysuru", state: "Karnataka", type: "Autonomous / State" },
  { name: "Sri Jayachamarajendra College of Engineering (SJCE)", shortName: "SJCE / JSS", city: "Mysuru", state: "Karnataka", type: "Autonomous / State" },
  { name: "Manipal Institute of Technology (MIT Manipal)", shortName: "MIT Manipal", city: "Manipal", state: "Karnataka", type: "Private University" },
  { name: "Sahyadri College of Engineering & Management", shortName: "Sahyadri", city: "Mangaluru", state: "Karnataka", type: "Autonomous / State" },
  { name: "National Institute of Technology Karnataka (NITK Surathkal)", shortName: "NITK / NIT Surathkal", city: "Surathkal / Mangaluru", state: "Karnataka", type: "NIT" },
  { name: "Indian Institute of Science (IISc)", shortName: "IISc", city: "Bengaluru", state: "Karnataka", type: "Government" },
  { name: "International Institute of Information Technology Bangalore (IIITB)", shortName: "IIIT Bangalore", city: "Bengaluru", state: "Karnataka", type: "IIIT" },
  { name: "NMAM Institute of Technology (NMAMIT Nitte)", shortName: "NMAMIT", city: "Nitte", state: "Karnataka", type: "Autonomous / State" },
  { name: "KLE Technological University (BVBCET)", shortName: "KLE Tech", city: "Hubballi", state: "Karnataka", type: "Autonomous / State" },

  // Premier Central Institutes
  { name: "Indian Institute of Technology Bombay (IIT Bombay)", shortName: "IITB", city: "Mumbai", state: "Maharashtra", type: "IIT" },
  { name: "Indian Institute of Technology Delhi (IIT Delhi)", shortName: "IITD", city: "New Delhi", state: "Delhi (NCR)", type: "IIT" },
  { name: "Indian Institute of Technology Madras (IIT Madras)", shortName: "IITM", city: "Chennai", state: "Tamil Nadu", type: "IIT" },
  { name: "Indian Institute of Technology Kharagpur (IIT Kharagpur)", shortName: "IIT KGP", city: "Kharagpur", state: "West Bengal", type: "IIT" },
  { name: "Indian Institute of Technology Kanpur (IIT Kanpur)", shortName: "IITK", city: "Kanpur", state: "Uttar Pradesh", type: "IIT" },
  { name: "Indian Institute of Technology Hyderabad (IIT Hyderabad)", shortName: "IITH", city: "Hyderabad", state: "Telangana", type: "IIT" },
  { name: "BITS Pilani (Pilani Campus)", shortName: "BITS Pilani", city: "Pilani", state: "Rajasthan", type: "BITS" },
  { name: "BITS Pilani (K.K. Birla Goa Campus)", shortName: "BITS Goa", city: "Zuarinagar", state: "Goa", type: "BITS" },
  { name: "BITS Pilani (Hyderabad Campus)", shortName: "BITS Hyderabad", city: "Hyderabad", state: "Telangana", type: "BITS" },
  { name: "National Institute of Technology Tiruchirappalli (NIT Trichy)", shortName: "NITT / NIT Trichy", city: "Tiruchirappalli", state: "Tamil Nadu", type: "NIT" },
  { name: "National Institute of Technology Warangal (NIT Warangal)", shortName: "NITW", city: "Warangal", state: "Telangana", type: "NIT" },
  { name: "International Institute of Information Technology Hyderabad (IIIT-H)", shortName: "IIIT Hyderabad", city: "Hyderabad", state: "Telangana", type: "IIIT" },
  { name: "Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)", shortName: "IIIT Delhi", city: "New Delhi", state: "Delhi (NCR)", type: "IIIT" },

  // Maharashtra
  { name: "COEP Technological University (College of Engineering Pune)", shortName: "COEP", city: "Pune", state: "Maharashtra", type: "Government" },
  { name: "Veermata Jijabai Technological Institute (VJTI)", shortName: "VJTI Mumbai", city: "Mumbai", state: "Maharashtra", type: "Government" },
  { name: "Pune Institute of Computer Technology (PICT)", shortName: "PICT Pune", city: "Pune", state: "Maharashtra", type: "Autonomous / State" },
  { name: "Vishwakarma Institute of Technology (VIT Pune)", shortName: "VIT Pune", city: "Pune", state: "Maharashtra", type: "Autonomous / State" },

  // Tamil Nadu
  { name: "College of Engineering Guindy (CEG Anna University)", shortName: "CEG Anna Univ", city: "Chennai", state: "Tamil Nadu", type: "Government" },
  { name: "PSG College of Technology (PSG Tech)", shortName: "PSG Tech", city: "Coimbatore", state: "Tamil Nadu", type: "Autonomous / State" },
  { name: "Sri Sivasubramaniya Nadar College of Engineering (SSN)", shortName: "SSN Chennai", city: "Chennai", state: "Tamil Nadu", type: "Autonomous / State" },
  { name: "Vellore Institute of Technology (VIT Vellore)", shortName: "VIT Vellore", city: "Vellore", state: "Tamil Nadu", type: "Private University" },
  { name: "SRM Institute of Science and Technology (SRM KTR)", shortName: "SRM KTR", city: "Chennai", state: "Tamil Nadu", type: "Private University" },

  // Telangana & Andhra Pradesh
  { name: "Chaitanya Bharathi Institute of Technology (CBIT)", shortName: "CBIT", city: "Hyderabad", state: "Telangana", type: "Autonomous / State" },
  { name: "VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)", shortName: "VNR VJIET", city: "Hyderabad", state: "Telangana", type: "Autonomous / State" },
  { name: "Vasavi College of Engineering (VCE)", shortName: "Vasavi Hyderabad", city: "Hyderabad", state: "Telangana", type: "Autonomous / State" },
  { name: "KL Deemed to be University (KLEF)", shortName: "KL University", city: "Guntur / Vijayawada", state: "Andhra Pradesh", type: "Private University" },

  // Delhi-NCR, Haryana, Punjab & North India
  { name: "Delhi Technological University (DTU / formerly DCE)", shortName: "DTU", city: "New Delhi", state: "Delhi (NCR)", type: "Government" },
  { name: "Netaji Subhas University of Technology (NSUT)", shortName: "NSUT", city: "New Delhi", state: "Delhi (NCR)", type: "Government" },
  { name: "Indira Gandhi Delhi Technical University for Women (IGDTUW)", shortName: "IGDTUW", city: "New Delhi", state: "Delhi (NCR)", type: "Government" },
  { name: "Thapar Institute of Engineering and Technology (TIET)", shortName: "Thapar Patiala", city: "Patiala", state: "Punjab", type: "Private University" },
  { name: "Punjab Engineering College (PEC Chandigarh)", shortName: "PEC Chandigarh", city: "Chandigarh", state: "Chandigarh", type: "Government" },
  { name: "Jaypee Institute of Information Technology (JIIT Noida)", shortName: "JIIT Noida", city: "Noida", state: "Uttar Pradesh", type: "Private University" },

  // Kerala, West Bengal, Gujarat, Odisha & Others
  { name: "College of Engineering Trivandrum (CET)", shortName: "CET Trivandrum", city: "Thiruvananthapuram", state: "Kerala", type: "Government" },
  { name: "Govt. Model Engineering College (MEC Thrikkakara)", shortName: "MEC Kochi", city: "Kochi", state: "Kerala", type: "Government" },
  { name: "Jadavpur University (Faculty of Engineering & Technology)", shortName: "Jadavpur Univ", city: "Kolkata", state: "West Bengal", type: "Government" },
  { name: "Indian Institute of Engineering Science and Technology (IIEST Shibpur)", shortName: "IIEST Shibpur", city: "Howrah", state: "West Bengal", type: "Government" },
  { name: "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)", shortName: "DA-IICT", city: "Gandhinagar", state: "Gujarat", type: "Private University" },
  { name: "Birla Institute of Technology Mesra (BIT Mesra)", shortName: "BIT Mesra", city: "Ranchi", state: "Jharkhand", type: "Autonomous / State" },
  { name: "Kalinga Institute of Industrial Technology (KIIT)", shortName: "KIIT Bhubaneswar", city: "Bhubaneswar", state: "Odisha", type: "Private University" },
  { name: "Shri Govindram Seksaria Institute of Technology and Science (SGSITS)", shortName: "SGSITS Indore", city: "Indore", state: "Madhya Pradesh", type: "Autonomous / State" },
];