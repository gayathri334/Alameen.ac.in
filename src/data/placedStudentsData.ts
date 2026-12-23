export interface PlacedStudentRecord {
  sNo?: string | number;
  regNo?: string;
  name: string;
  company: string;
  packageLpa: number; // e.g. 5.0, 3.6, 12.0
  packageText: string; // e.g. "5.00 LPA"
  studentCount?: number; // for summary rows
}

export interface DepartmentPlacementGroup {
  deptCode: "CSE" | "ECE" | "EEE" | "CIVIL" | "MECH";
  deptName: string;
  totalPlaced: number;
  records: PlacedStudentRecord[];
}

export interface BatchPlacementYearData {
  batchSlug: string; // e.g. "2017-2021"
  batchLabel: string; // e.g. "2017 – 2021"
  totalPlaced: number;
  highestPackage: string; // e.g. "₹12 LPA"
  topCompany: string; // e.g. "Altiostar"
  pdfUrl?: string;
  departments: DepartmentPlacementGroup[];
}

export const PLACED_STUDENTS_BATCH_DATA: Record<string, BatchPlacementYearData> = {
  "2017-2021": {
    batchSlug: "2017-2021",
    batchLabel: "2017 – 2021",
    totalPlaced: 232,
    highestPackage: "₹12.00 LPA",
    topCompany: "Altiostar",
    pdfUrl: "/documents/placed-students-2017-2021.pdf",
    departments: [
      {
        deptCode: "CSE",
        deptName: "B.E. (Computer Science and Engineering)",
        totalPlaced: 53,
        records: [
          { sNo: 1, regNo: "730217104010", name: "Basith.K", company: "Robert Bosch", packageLpa: 5.0, packageText: "5.00 LPA" },
          { sNo: 2, regNo: "730217104025", name: "Kishore.R", company: "R.D. Skynet", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 3, regNo: "730217104016", name: "Haroon Rashid.A", company: "HCL Technologies", packageLpa: 3.65, packageText: "3.65 LPA" },
          { sNo: 4, regNo: "730217104040", name: "Parveen Banu.K", company: "HCL Technologies", packageLpa: 3.65, packageText: "3.65 LPA" },
          { sNo: 5, regNo: "730217104054", name: "Vijay.T", company: "R.D. Skynet", packageLpa: 3.6, packageText: "3.60 LPA" },
          {
            sNo: "6–19",
            regNo: "Batch Selection",
            name: "Arunkumar.M, Aysa Begam.A, GunaSekar.P, Hemalatha.P, Shaik Rizwan Basha, Sridhar.T, Abul Hassan Sahib, Dheena.J, Sowmiya.R, Muhammed Navas.E.P, Arif basha.I, Boopathi.K, Mohammed Hafsal, Rashika.S",
            company: "Soft Square",
            packageLpa: 3.6,
            packageText: "3.60 LPA",
            studentCount: 14,
          },
          { sNo: 20, regNo: "730217104035", name: "Mohamed Syed.J", company: "Zuci Systems", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "21–33",
            regNo: "Batch Selection",
            name: "Afrin Banu.S, Mohammed Arshad.P, Santhosh.K, Mohammed Ashif, Meena.V, Aparna.M, Amrin Wasima.S, Hari Kumar.C, Junaid.K, Poovarasan.G, Pavithra.S, Umar farooq.A, Indhumathi.M.R",
            company: "Virtual Maze",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 13,
          },
          {
            sNo: "34–38",
            regNo: "Batch Selection",
            name: "Sek Mohammed Abdul Kahter, Naveen.R, Nithitanandhan.D, Kadharbee.S, Mohamed Azarudeen.M",
            company: "Aveon Infotech",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 5,
          },
          { sNo: 39, regNo: "730217104024", name: "Khalidusain.A", company: "HCL Technologies", packageLpa: 2.75, packageText: "2.75 LPA" },
          {
            sNo: "40–53",
            regNo: "Batch Selection",
            name: "Asha Begum.R, Azarudheen.S, Farhana Yasmin.I, Ganavelu.S, Hasanul Banna, Jambika.R, Jayasudha.P, Mohamed Dhamimul Ansari.J, Mohamed Rabeek.A, Mohammed Suhail.P.K, Noor Basha.H, Sahjas.A, Sanjjev.S, Srigughan.D",
            company: "Vivid Infotech",
            packageLpa: 2.4,
            packageText: "2.40 LPA",
            studentCount: 14,
          },
        ],
      },
      {
        deptCode: "ECE",
        deptName: "B.E. (Electronics and Communication Engineering)",
        totalPlaced: 28,
        records: [
          { sNo: 1, regNo: "730217106001", name: "Aaffila Asmath J", company: "Virtual Maze", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 5, regNo: "730217106005", name: "Ahamed Zubair S", company: "Aveon Infotech", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 7, regNo: "730217106009", name: "Birundha M", company: "Virtual Maze", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 8, regNo: "730217106011", name: "Imthadullah A", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 10, regNo: "730217106013", name: "Janani Priya A", company: "Altiostar", packageLpa: 12.0, packageText: "12.00 LPA" },
          { sNo: 13, regNo: "730217106016", name: "Mohamedasif S", company: "Coral Rewinding", packageLpa: 2.64, packageText: "2.64 LPA" },
          { sNo: 15, regNo: "730217106018", name: "Mohamed Suhail M", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 18, regNo: "730217106022", name: "Mohammed Arsath S", company: "Byju's", packageLpa: 4.75, packageText: "4.75 LPA" },
          { sNo: 19, regNo: "730217106023", name: "Mohanapriya C", company: "Aveon Infotech", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 23, regNo: "730217106030", name: "Sowparnika S", company: "Aveon Infotech", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 24, regNo: "730217106031", name: "Sulthana M", company: "Virtual Maze", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 27, regNo: "730217106302", name: "Dhivyasri C", company: "One Yes Infotech", packageLpa: 8.0, packageText: "8.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "17 Engineering Graduates",
            company: "VPG Sensors / Coral Rewinding / Evoriea Infotech / Vivid Infotech",
            packageLpa: 2.5,
            packageText: "2.35 – 2.64 LPA",
            studentCount: 17,
          },
        ],
      },
      {
        deptCode: "EEE",
        deptName: "B.E. (Electrical and Electronics Engineering)",
        totalPlaced: 31,
        records: [
          { sNo: 11, regNo: "730217105016", name: "Madhubala V", company: "Capgemini", packageLpa: 4.0, packageText: "4.00 LPA" },
          { sNo: 21, regNo: "730217105031", name: "Raihana A", company: "CTS", packageLpa: 4.01, packageText: "4.01 LPA" },
          { sNo: 27, regNo: "730217105040", name: "Tamilarasu R", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 30, regNo: "730217105304", name: "Kaviyan M", company: "One Yes Infotech", packageLpa: 8.0, packageText: "8.00 LPA" },
          { sNo: 19, regNo: "730217105028", name: "Nandha Kumar R", company: "Virtual Maze", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 2, regNo: "730217105002", name: "Abdul Rakoob Rahim S", company: "Aveon Infotech", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "24 Electrical Graduates",
            company: "VPG Sensors / Coral Rewinding / Vivid Infotech / Evoriea Infotech / Exnovations",
            packageLpa: 2.5,
            packageText: "2.35 – 2.64 LPA",
            studentCount: 24,
          },
        ],
      },
      {
        deptCode: "CIVIL",
        deptName: "B.E. (Civil Engineering)",
        totalPlaced: 28,
        records: [
          { sNo: 1, regNo: "Civil Group 1", name: "5 Civil Engineering Graduates", company: "CPLR Softech", packageLpa: 2.4, packageText: "2.40 LPA", studentCount: 5 },
          { sNo: 2, regNo: "Civil Group 2", name: "7 Civil Engineering Graduates", company: "Rafik Industries", packageLpa: 2.16, packageText: "2.16 LPA", studentCount: 7 },
          { sNo: 3, regNo: "Civil Group 3", name: "6 Civil Engineering Graduates", company: "A. Nagulan Contractor", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 6 },
          { sNo: 4, regNo: "Civil Group 4", name: "6 Civil Engineering Graduates", company: "M.H Construction", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 6 },
          { sNo: 5, regNo: "Civil Group 5", name: "4 Civil Engineering Graduates", company: "V.Sathyamoorthy & Co", packageLpa: 1.44, packageText: "1.44 LPA", studentCount: 4 },
        ],
      },
      {
        deptCode: "MECH",
        deptName: "B.E. (Mechanical Engineering)",
        totalPlaced: 92,
        records: [
          { sNo: 1, regNo: "Mech Group 1", name: "13 Mechanical Graduates", company: "Coral Rewinding", packageLpa: 2.64, packageText: "2.64 LPA", studentCount: 13 },
          { sNo: 2, regNo: "Mech Group 2", name: "19 Mechanical Graduates", company: "Steel Strips Group", packageLpa: 2.4, packageText: "2.40 LPA", studentCount: 19 },
          { sNo: 3, regNo: "Mech Group 3", name: "22 Mechanical Graduates", company: "KIML", packageLpa: 1.8, packageText: "1.80 LPA", studentCount: 22 },
          { sNo: 4, regNo: "Mech Group 4", name: "17 Mechanical Graduates", company: "Auto Tech", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 17 },
          { sNo: 5, regNo: "Mech Group 5", name: "18 Mechanical Graduates", company: "Sankar Sealing Systems", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 18 },
        ],
      },
    ],
  },
  "2018-2022": {
    batchSlug: "2018-2022",
    batchLabel: "2018 – 2022",
    totalPlaced: 113,
    highestPackage: "₹8.00 LPA",
    topCompany: "One Yes Infotech",
    pdfUrl: "/documents/placed-students-2018-2022.pdf",
    departments: [
      {
        deptCode: "CSE",
        deptName: "B.E. (Computer Science and Engineering)",
        totalPlaced: 30,
        records: [
          {
            sNo: "1–7",
            regNo: "Batch Selection",
            name: "Ayesha Sidhiha B, Danish Jamal V K, Jannadulfirthous M, Jenifer P, Kowshika N, Mohammed Musthafa M, Raliya M",
            company: "Soft Square",
            packageLpa: 3.6,
            packageText: "3.60 LPA",
            studentCount: 7,
          },
          { sNo: 8, regNo: "730218104029", name: "Salman Hussain Z", company: "Wipro", packageLpa: 3.5, packageText: "3.50 LPA" },
          { sNo: 9, regNo: "730218104017", name: "Mohamed Nowfal A", company: "Maventic", packageLpa: 3.5, packageText: "3.50 LPA" },
          {
            sNo: "10–15",
            regNo: "Batch Selection",
            name: "Dhanushya M, Honey Steephen K, Sangavi R, Sangavi S, Yasmin Begum R, Yasmine A",
            company: "Virtual Maze",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 6,
          },
          {
            sNo: "16–21",
            regNo: "Batch Selection",
            name: "Syed Irfan SA, Asif S, Bhuvaneshwari S, Dhanasekaran G, Mythili M, Pavithra M",
            company: "Aveon Infotech",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 6,
          },
          {
            sNo: "22–23",
            regNo: "Batch Selection",
            name: "Mahuthiya A, Prabakaran R",
            company: "Thoughtbees",
            packageLpa: 2.8,
            packageText: "2.64 – 3.00 LPA",
            studentCount: 2,
          },
          {
            sNo: "24–30",
            regNo: "Batch Selection",
            name: "Kaniza T A, Muhammed Mishab P.P, Abdulrahim U, Priyadevi M, Raheema Begum K, Naseema M, Tamilarasi M",
            company: "Vivid Infotech",
            packageLpa: 2.4,
            packageText: "2.40 LPA",
            studentCount: 7,
          },
        ],
      },
      {
        deptCode: "ECE",
        deptName: "B.E. (Electronics and Communication Engineering)",
        totalPlaced: 15,
        records: [
          { sNo: 2, regNo: "730218106002", name: "Dharani M", company: "One Yes Infotech", packageLpa: 8.0, packageText: "8.00 LPA" },
          { sNo: 7, regNo: "730218106008", name: "Mohamed Yusuf K", company: "Hakuna Matata", packageLpa: 5.1, packageText: "5.10 LPA" },
          { sNo: 15, regNo: "730218106301", name: "Hari Prasath G", company: "TATA", packageLpa: 3.36, packageText: "3.36 LPA" },
          { sNo: 6, regNo: "730218106007", name: "Mohamed Thameem T", company: "Coral Rewinding", packageLpa: 2.64, packageText: "2.64 LPA" },
          { sNo: 4, regNo: "730218106005", name: "Kowsalya V", company: "VPG Sensors", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "10 ECE Graduates",
            company: "VPG Sensors / Coral Rewinding / Aveon Infotech / Evoriea Infotech",
            packageLpa: 2.6,
            packageText: "2.35 – 3.00 LPA",
            studentCount: 10,
          },
        ],
      },
      {
        deptCode: "EEE",
        deptName: "B.E. (Electrical and Electronics Engineering)",
        totalPlaced: 14,
        records: [
          { sNo: 9, regNo: "730218105012", name: "Shaik Mohammed Azharudeen", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 12, regNo: "730218105015", name: "Vignesh V", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 7, regNo: "730218105008", name: "Mohamed Raiz R", company: "Iwave Systems", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 3, regNo: "730218105004", name: "Ijaz Ahamed S", company: "Brain Child Technologies", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "10 Electrical Graduates",
            company: "VPG Sensors / Coral Rewinding / Evoriea Infotech",
            packageLpa: 2.5,
            packageText: "2.35 – 2.64 LPA",
            studentCount: 10,
          },
        ],
      },
      {
        deptCode: "MECH",
        deptName: "B.E. (Mechanical Engineering)",
        totalPlaced: 44,
        records: [
          { sNo: 1, regNo: "Mech Group 1", name: "1 Mechanical Graduate", company: "Data Logics", packageLpa: 3.0, packageText: "3.00 LPA", studentCount: 1 },
          { sNo: 2, regNo: "Mech Group 2", name: "9 Mechanical Graduates", company: "CPLR Softech", packageLpa: 2.4, packageText: "2.40 LPA", studentCount: 9 },
          { sNo: 3, regNo: "Mech Group 3", name: "9 Mechanical Graduates", company: "Bhavani Industries", packageLpa: 2.4, packageText: "2.40 LPA", studentCount: 9 },
          { sNo: 4, regNo: "Mech Group 4", name: "12 Mechanical Graduates", company: "KEMS Auto Component Ltd.", packageLpa: 2.16, packageText: "2.16 LPA", studentCount: 12 },
          { sNo: 5, regNo: "Mech Group 5", name: "12 Mechanical Graduates", company: "Bharat Fritz Werner Ltd. (BFW)", packageLpa: 2.0, packageText: "2.00 LPA", studentCount: 12 },
        ],
      },
      {
        deptCode: "CIVIL",
        deptName: "B.E. (Civil Engineering)",
        totalPlaced: 10,
        records: [
          { sNo: 1, regNo: "Civil Group 1", name: "5 Civil Graduates", company: "Rafik Industries", packageLpa: 2.16, packageText: "2.16 LPA", studentCount: 5 },
          { sNo: 2, regNo: "Civil Group 2", name: "2 Civil Graduates", company: "A. Nagulan Contractor", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 2 },
          { sNo: 3, regNo: "Civil Group 3", name: "2 Civil Graduates", company: "M.H Construction", packageLpa: 1.5, packageText: "1.50 LPA", studentCount: 2 },
        ],
      },
    ],
  },
  "2019-2023": {
    batchSlug: "2019-2023",
    batchLabel: "2019 – 2023",
    totalPlaced: 110,
    highestPackage: "₹8.00 LPA",
    topCompany: "One Yes InfoTech",
    pdfUrl: "/documents/placed-students-2019-2023.pdf",
    departments: [
      {
        deptCode: "CSE",
        deptName: "B.E. (Computer Science and Engineering)",
        totalPlaced: 36,
        records: [
          {
            sNo: "1–4",
            regNo: "Batch Selection",
            name: "Janani S, Thillai Rajan M, Hussain Fardheen Nasir A, Manimekalai C",
            company: "One Yes InfoTech",
            packageLpa: 8.0,
            packageText: "8.00 LPA",
            studentCount: 4,
          },
          {
            sNo: "5–10",
            regNo: "Batch Selection",
            name: "Esaiyazhini P, Rizwana AR, Sakthi K, Geetha M, Lalitha K, Mohammed Musthafa H",
            company: "PiBi Technologies",
            packageLpa: 4.8,
            packageText: "4.80 LPA",
            studentCount: 6,
          },
          { sNo: 11, regNo: "730219104019", name: "Mohamed Sulthan M", company: "Jman Group", packageLpa: 3.5, packageText: "3.50 LPA" },
          {
            sNo: "12–22",
            regNo: "Batch Selection",
            name: "11 CSE Graduates",
            company: "Virtual Maze",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 11,
          },
          {
            sNo: "23–29",
            regNo: "Batch Selection",
            name: "7 CSE Graduates",
            company: "Aveon Infotech",
            packageLpa: 3.0,
            packageText: "3.00 LPA",
            studentCount: 7,
          },
          {
            sNo: "30–36",
            regNo: "Batch Selection",
            name: "7 CSE Graduates",
            company: "Vivid Infotech",
            packageLpa: 2.4,
            packageText: "2.40 LPA",
            studentCount: 7,
          },
        ],
      },
      {
        deptCode: "ECE",
        deptName: "B.E. (Electronics and Communication Engineering)",
        totalPlaced: 17,
        records: [
          {
            sNo: "8, 12, 16",
            regNo: "Batch Selection",
            name: "Mohamed Saburur Rahman S, Yogamadeshwaran M, Sathish Kumar P",
            company: "One Yes Infotech",
            packageLpa: 8.0,
            packageText: "8.00 LPA",
            studentCount: 3,
          },
          { sNo: 9, regNo: "730219106011", name: "Samhan R", company: "Avalon Technologies", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 17, regNo: "730219106501", name: "Parveen Banu R", company: "Data Logics", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "12 ECE Graduates",
            company: "Coral Rewinding / VPG Sensors / Vivid Infotech / Evoriea Infotech",
            packageLpa: 2.5,
            packageText: "2.35 – 2.64 LPA",
            studentCount: 12,
          },
        ],
      },
      {
        deptCode: "EEE",
        deptName: "B.E. (Electrical and Electronics Engineering)",
        totalPlaced: 18,
        records: [
          { sNo: 10, regNo: "730219105012", name: "Nandhini B", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          { sNo: 15, regNo: "730219105302", name: "Mohamed Surbudin N", company: "PiBi Technologies", packageLpa: 4.8, packageText: "4.80 LPA" },
          {
            sNo: "13, 17",
            regNo: "Batch Selection",
            name: "Yasar Arabhath M, Yusufkhan Sahib A",
            company: "One Yes Infotech",
            packageLpa: 8.0,
            packageText: "8.00 LPA",
            studentCount: 2,
          },
          { sNo: 3, regNo: "730219105003", name: "Ahamed B", company: "Data Logics", packageLpa: 3.0, packageText: "3.00 LPA" },
          {
            sNo: "—",
            regNo: "Batch Selection",
            name: "12 Electrical Graduates",
            company: "Coral Rewinding / VPG Sensors / Virtual Maze / Evoriea Infotech",
            packageLpa: 2.6,
            packageText: "2.35 – 3.00 LPA",
            studentCount: 12,
          },
        ],
      },
      {
        deptCode: "MECH",
        deptName: "B.E. (Mechanical Engineering)",
        totalPlaced: 23,
        records: [
          { sNo: 1, regNo: "Mech Group 1", name: "4 Mechanical Graduates", company: "Data Logics", packageLpa: 3.0, packageText: "3.00 LPA", studentCount: 4 },
          { sNo: 2, regNo: "Mech Group 2", name: "9 Mechanical Graduates", company: "Coral Rewinding", packageLpa: 2.64, packageText: "2.64 LPA", studentCount: 9 },
          { sNo: 3, regNo: "Mech Group 3", name: "10 Mechanical Graduates", company: "VPG Sensors", packageLpa: 2.35, packageText: "2.35 LPA", studentCount: 10 },
        ],
      },
      {
        deptCode: "CIVIL",
        deptName: "B.E. (Civil Engineering)",
        totalPlaced: 16,
        records: [
          { sNo: 1, regNo: "Civil Group 1", name: "6 Civil Graduates", company: "Rafik Industries", packageLpa: 2.16, packageText: "2.16 LPA", studentCount: 6 },
          { sNo: 2, regNo: "Civil Group 2", name: "5 Civil Graduates", company: "M.H Construction", packageLpa: 1.8, packageText: "1.80 LPA", studentCount: 5 },
          { sNo: 3, regNo: "Civil Group 3", name: "5 Civil Graduates", company: "A. Nagulan Contractor", packageLpa: 1.8, packageText: "1.80 LPA", studentCount: 5 },
        ],
      },
    ],
  },
  "2020-2024": {
    batchSlug: "2020-2024",
    batchLabel: "2020 – 2024",
    totalPlaced: 114,
    highestPackage: "₹8.00 LPA",
    topCompany: "Wipro / Hexaware",
    pdfUrl: "/documents/placed-students-2020-2024.pdf",
    departments: [
      {
        deptCode: "CSE",
        deptName: "B.E. (Computer Science and Engineering)",
        totalPlaced: 38,
        records: [
          { sNo: 1, regNo: "730220104001", name: "Abinaya K", company: "Hexaware", packageLpa: 4.0, packageText: "4.00 LPA" },
          { sNo: 2, regNo: "730220104005", name: "Balamurugan S", company: "Jilaba Software", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 3, regNo: "730220104012", name: "Dinesh Kumar R", company: "Wipro", packageLpa: 3.5, packageText: "3.50 LPA" },
          { sNo: 4, regNo: "730220104018", name: "Gokul N", company: "Shloklabs", packageLpa: 1.8, packageText: "1.80 LPA" },
          { sNo: "5–38", regNo: "Batch Selection", name: "34 CSE Graduates", company: "COAPPS / VCIDEX / Vivid Infotech", packageLpa: 2.8, packageText: "2.40 – 3.00 LPA", studentCount: 34 },
        ],
      },
      {
        deptCode: "ECE",
        deptName: "B.E. (Electronics and Communication Engineering)",
        totalPlaced: 28,
        records: [
          { sNo: 1, regNo: "730220106004", name: "Deepak S", company: "TVS Upasana", packageLpa: 2.11, packageText: "2.11 LPA" },
          { sNo: 2, regNo: "730220106010", name: "Hariharan M", company: "Hexaware", packageLpa: 4.0, packageText: "4.00 LPA" },
          { sNo: "3–28", regNo: "Batch Selection", name: "26 ECE Graduates", company: "Foxconn / TVS Upasana / Jilaba Software", packageLpa: 2.5, packageText: "2.11 – 3.00 LPA", studentCount: 26 },
        ],
      },
      {
        deptCode: "EEE",
        deptName: "B.E. (Electrical and Electronics Engineering)",
        totalPlaced: 20,
        records: [
          { sNo: 1, regNo: "730220105002", name: "Gokulraj N", company: "Sky Solar's", packageLpa: 1.56, packageText: "1.56 LPA" },
          { sNo: 2, regNo: "730220105008", name: "Suriyaprakash S", company: "Sky Solar's", packageLpa: 1.56, packageText: "1.56 LPA" },
          { sNo: "3–20", regNo: "Batch Selection", name: "18 EEE Graduates", company: "Jilaba Software / Shloklabs / Evorha", packageLpa: 2.4, packageText: "1.80 – 3.00 LPA", studentCount: 18 },
        ],
      },
      {
        deptCode: "MECH",
        deptName: "B.E. (Mechanical Engineering)",
        totalPlaced: 28,
        records: [
          { sNo: "1–19", regNo: "Batch Selection", name: "19 Mechanical Graduates", company: "TVS Upasana Ltd", packageLpa: 2.11, packageText: "2.11 LPA", studentCount: 19 },
          { sNo: "20–28", regNo: "Batch Selection", name: "9 Mechanical Graduates", company: "Auto Tech / Sankar Sealing", packageLpa: 1.8, packageText: "1.50 – 2.00 LPA", studentCount: 9 },
        ],
      },
    ],
  },
  "2021-2025": {
    batchSlug: "2021-2025",
    batchLabel: "2021 – 2025",
    totalPlaced: 125,
    highestPackage: "₹3.00 LPA",
    topCompany: "ProFuture / AtoZero / Jilaba",
    pdfUrl: "/documents/placed-students-2021-2025.pdf",
    departments: [
      {
        deptCode: "CSE",
        deptName: "B.E. (Computer Science and Engineering)",
        totalPlaced: 42,
        records: [
          { sNo: 1, regNo: "730221104003", name: "Arun", company: "ProFuture Tech Solutions", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 2, regNo: "730221104018", name: "Mohamed Asarudeen T", company: "ProFuture Tech Solutions", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 3, regNo: "730221104032", name: "Sabitha", company: "ProFuture Tech Solutions", packageLpa: 3.0, packageText: "3.00 LPA" },
          { sNo: 4, regNo: "730221104022", name: "Mohamed Asfak S", company: "SkyRaan Technologies", packageLpa: 2.4, packageText: "2.40 LPA" },
          { sNo: "5–42", regNo: "Batch Selection", name: "38 CSE Graduates", company: "AtoZero / Jilaba Software / Real Tech", packageLpa: 2.6, packageText: "2.00 – 3.00 LPA", studentCount: 38 },
        ],
      },
      {
        deptCode: "ECE",
        deptName: "B.E. (Electronics and Communication Engineering)",
        totalPlaced: 30,
        records: [
          { sNo: 1, regNo: "730221106008", name: "Zubair Ahamed", company: "Real Tech Systems", packageLpa: 2.06, packageText: "2.06 LPA" },
          { sNo: 2, regNo: "730221106015", name: "Nagur Meeran Riyaz", company: "Real Tech Systems", packageLpa: 2.06, packageText: "2.06 LPA" },
          { sNo: "3–30", regNo: "Batch Selection", name: "28 ECE Graduates", company: "Real Tech / ProFuture / AtoZero", packageLpa: 2.5, packageText: "2.00 – 3.00 LPA", studentCount: 28 },
        ],
      },
      {
        deptCode: "EEE",
        deptName: "B.E. (Electrical and Electronics Engineering)",
        totalPlaced: 25,
        records: [
          { sNo: 1, regNo: "730221105004", name: "Sakthi Prasath", company: "Real Tech Systems", packageLpa: 2.06, packageText: "2.06 LPA" },
          { sNo: "2–25", regNo: "Batch Selection", name: "24 EEE Graduates", company: "Real Tech / AtoZero / Sky Solar's", packageLpa: 2.3, packageText: "1.80 – 2.50 LPA", studentCount: 24 },
        ],
      },
      {
        deptCode: "MECH",
        deptName: "B.E. (Mechanical Engineering)",
        totalPlaced: 28,
        records: [
          { sNo: "1–28", regNo: "Batch Selection", name: "28 Mechanical Graduates", company: "BFW / TVS Upasana / Auto Tech", packageLpa: 2.1, packageText: "1.80 – 2.40 LPA", studentCount: 28 },
        ],
      },
    ],
  },
};
