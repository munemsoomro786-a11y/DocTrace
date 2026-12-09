// DocTrace doctor dataset (210 doctors across Pakistan)
const GENERATED_DOCTORS = [
  {
    "id": "dr-001",
    "name": "Dr. Amna Sial",
    "specialty": "General Physician",
    "clinicName": "Sial Physician Clinic",
    "coordinates": {
      "lat": 24.8482,
      "lng": 67.0061
    },
    "contactPhone": "+92-390-5143326",
    "consultationFee": 1500,
    "rating": 4.8,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced General Physician serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-002",
    "name": "Dr. Amna Ali",
    "specialty": "General Physician",
    "clinicName": "Ali Physician Clinic",
    "coordinates": {
      "lat": 24.8492,
      "lng": 67.0225
    },
    "contactPhone": "+92-388-2165319",
    "consultationFee": 2000,
    "rating": 4.3,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced General Physician serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "AA",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-003",
    "name": "Dr. Asad Abbas",
    "specialty": "Cardiologist",
    "clinicName": "Abbas Cardiologist Clinic",
    "coordinates": {
      "lat": 24.8551,
      "lng": 67.0012
    },
    "contactPhone": "+92-389-1765655",
    "consultationFee": 1800,
    "rating": 4.7,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Cardiologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "AA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-004",
    "name": "Dr. Khalid Hussain",
    "specialty": "Cardiologist",
    "clinicName": "Hussain Cardiologist Clinic",
    "coordinates": {
      "lat": 24.8812,
      "lng": 66.9821
    },
    "contactPhone": "+92-397-8320065",
    "consultationFee": 4100,
    "rating": 4.5,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Cardiologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "KH",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-005",
    "name": "Dr. Yasmin Ali",
    "specialty": "Dermatologist",
    "clinicName": "Ali Dermatologist Clinic",
    "coordinates": {
      "lat": 24.8581,
      "lng": 66.983
    },
    "contactPhone": "+92-307-2684904",
    "consultationFee": 3300,
    "rating": 4.4,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Dermatologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "YA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-006",
    "name": "Dr. Asim Tariq",
    "specialty": "Dermatologist",
    "clinicName": "Tariq Dermatologist Clinic",
    "coordinates": {
      "lat": 24.8359,
      "lng": 67.0208
    },
    "contactPhone": "+92-328-7696957",
    "consultationFee": 3300,
    "rating": 4.3,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Dermatologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "AT",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-007",
    "name": "Dr. Sadia Butt",
    "specialty": "Neurologist",
    "clinicName": "Butt Neurologist Clinic",
    "coordinates": {
      "lat": 24.8758,
      "lng": 66.9999
    },
    "contactPhone": "+92-316-3876050",
    "consultationFee": 2300,
    "rating": 4.2,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Neurologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "SB",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-008",
    "name": "Dr. Sana Haqqani",
    "specialty": "Neurologist",
    "clinicName": "Haqqani Neurologist Clinic",
    "coordinates": {
      "lat": 24.8504,
      "lng": 67.0138
    },
    "contactPhone": "+92-338-9719635",
    "consultationFee": 3100,
    "rating": 4.9,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Neurologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "SH",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-009",
    "name": "Dr. Amna Ijaz",
    "specialty": "Pediatrician",
    "clinicName": "Ijaz Pediatrician Clinic",
    "coordinates": {
      "lat": 24.8791,
      "lng": 67.0252
    },
    "contactPhone": "+92-340-5702638",
    "consultationFee": 1500,
    "rating": 4,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Pediatrician serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "AI",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-010",
    "name": "Dr. Fatima Butt",
    "specialty": "Pediatrician",
    "clinicName": "Butt Pediatrician Clinic",
    "coordinates": {
      "lat": 24.8782,
      "lng": 66.9978
    },
    "contactPhone": "+92-348-7218411",
    "consultationFee": 3700,
    "rating": 4.4,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Pediatrician serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "FB",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-011",
    "name": "Dr. Zafar Ali",
    "specialty": "Gynecologist",
    "clinicName": "Ali Gynecologist Clinic",
    "coordinates": {
      "lat": 24.8437,
      "lng": 66.9965
    },
    "contactPhone": "+92-307-6523651",
    "consultationFee": 1200,
    "rating": 4.8,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Gynecologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "ZA",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-012",
    "name": "Dr. Tariq Sheikh",
    "specialty": "Gynecologist",
    "clinicName": "Sheikh Gynecologist Clinic",
    "coordinates": {
      "lat": 24.8732,
      "lng": 66.9982
    },
    "contactPhone": "+92-393-3673098",
    "consultationFee": 3600,
    "rating": 4.9,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Gynecologist serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "TS",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-013",
    "name": "Dr. Tariq Mahmood",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Mahmood Surgeon Clinic",
    "coordinates": {
      "lat": 24.875,
      "lng": 66.9773
    },
    "contactPhone": "+92-343-8537454",
    "consultationFee": 2400,
    "rating": 4.9,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Orthopedic Surgeon serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "TM",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-014",
    "name": "Dr. Faisal Jokhio",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Jokhio Surgeon Clinic",
    "coordinates": {
      "lat": 24.8737,
      "lng": 67.0162
    },
    "contactPhone": "+92-356-2926301",
    "consultationFee": 2800,
    "rating": 4.5,
    "neighborhood": "Central Karachi",
    "city": "Karachi",
    "bio": "Experienced Orthopedic Surgeon serving the Karachi community with state-of-the-art care and treatments.",
    "avatar": "FJ",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-015",
    "name": "Dr. Hamid Soomro",
    "specialty": "General Physician",
    "clinicName": "Soomro Physician Clinic",
    "coordinates": {
      "lat": 31.5056,
      "lng": 74.3354
    },
    "contactPhone": "+92-360-7565275",
    "consultationFee": 1800,
    "rating": 4.9,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced General Physician serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "HS",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-016",
    "name": "Dr. Yasmin Gul",
    "specialty": "General Physician",
    "clinicName": "Gul Physician Clinic",
    "coordinates": {
      "lat": 31.5226,
      "lng": 74.3725
    },
    "contactPhone": "+92-364-2038886",
    "consultationFee": 1900,
    "rating": 4.3,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced General Physician serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "YG",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-017",
    "name": "Dr. Bushra Noor",
    "specialty": "Cardiologist",
    "clinicName": "Noor Cardiologist Clinic",
    "coordinates": {
      "lat": 31.5041,
      "lng": 74.3448
    },
    "contactPhone": "+92-392-9319539",
    "consultationFee": 4900,
    "rating": 4.2,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Cardiologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "BN",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-018",
    "name": "Dr. Zahid Tarrar",
    "specialty": "Cardiologist",
    "clinicName": "Tarrar Cardiologist Clinic",
    "coordinates": {
      "lat": 31.4997,
      "lng": 74.3584
    },
    "contactPhone": "+92-393-4382883",
    "consultationFee": 1700,
    "rating": 4.4,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Cardiologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "ZT",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-019",
    "name": "Dr. Khalid Mengal",
    "specialty": "Dermatologist",
    "clinicName": "Mengal Dermatologist Clinic",
    "coordinates": {
      "lat": 31.516,
      "lng": 74.3493
    },
    "contactPhone": "+92-387-2744845",
    "consultationFee": 4900,
    "rating": 4.8,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Dermatologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "KM",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-020",
    "name": "Dr. Tahir Naqvi",
    "specialty": "Dermatologist",
    "clinicName": "Naqvi Dermatologist Clinic",
    "coordinates": {
      "lat": 31.4958,
      "lng": 74.3819
    },
    "contactPhone": "+92-390-8843264",
    "consultationFee": 3100,
    "rating": 4.4,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Dermatologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "TN",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-021",
    "name": "Dr. Waseem Sial",
    "specialty": "Neurologist",
    "clinicName": "Sial Neurologist Clinic",
    "coordinates": {
      "lat": 31.5373,
      "lng": 74.3835
    },
    "contactPhone": "+92-334-5131578",
    "consultationFee": 1000,
    "rating": 4.5,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Neurologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "WS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-022",
    "name": "Dr. Rabia Siddiqui",
    "specialty": "Neurologist",
    "clinicName": "Siddiqui Neurologist Clinic",
    "coordinates": {
      "lat": 31.5245,
      "lng": 74.3607
    },
    "contactPhone": "+92-346-1361804",
    "consultationFee": 3700,
    "rating": 4.6,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Neurologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "RS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-023",
    "name": "Dr. Yasmin Sheikh",
    "specialty": "Pediatrician",
    "clinicName": "Sheikh Pediatrician Clinic",
    "coordinates": {
      "lat": 31.5073,
      "lng": 74.3776
    },
    "contactPhone": "+92-389-6766224",
    "consultationFee": 4700,
    "rating": 4.2,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Pediatrician serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "YS",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-024",
    "name": "Dr. Rukhsana Nawaz",
    "specialty": "Pediatrician",
    "clinicName": "Nawaz Pediatrician Clinic",
    "coordinates": {
      "lat": 31.5146,
      "lng": 74.3595
    },
    "contactPhone": "+92-383-1267343",
    "consultationFee": 1500,
    "rating": 4.4,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Pediatrician serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "RN",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-025",
    "name": "Dr. Imran Nawaz",
    "specialty": "Gynecologist",
    "clinicName": "Nawaz Gynecologist Clinic",
    "coordinates": {
      "lat": 31.5069,
      "lng": 74.3553
    },
    "contactPhone": "+92-392-1821125",
    "consultationFee": 3300,
    "rating": 5,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Gynecologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "IN",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-026",
    "name": "Dr. Farhan Jokhio",
    "specialty": "Gynecologist",
    "clinicName": "Jokhio Gynecologist Clinic",
    "coordinates": {
      "lat": 31.4965,
      "lng": 74.3617
    },
    "contactPhone": "+92-310-6278848",
    "consultationFee": 2700,
    "rating": 4.7,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Gynecologist serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "FJ",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-027",
    "name": "Dr. Samina Ghani",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ghani Surgeon Clinic",
    "coordinates": {
      "lat": 31.5266,
      "lng": 74.3341
    },
    "contactPhone": "+92-336-5439026",
    "consultationFee": 4100,
    "rating": 4.7,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Orthopedic Surgeon serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "SG",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-028",
    "name": "Dr. Imran Afridi",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Afridi Surgeon Clinic",
    "coordinates": {
      "lat": 31.5351,
      "lng": 74.3589
    },
    "contactPhone": "+92-309-2063484",
    "consultationFee": 4100,
    "rating": 4.2,
    "neighborhood": "Central Lahore",
    "city": "Lahore",
    "bio": "Experienced Orthopedic Surgeon serving the Lahore community with state-of-the-art care and treatments.",
    "avatar": "IA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-029",
    "name": "Dr. Zahid Naqvi",
    "specialty": "General Physician",
    "clinicName": "Naqvi Physician Clinic",
    "coordinates": {
      "lat": 33.6787,
      "lng": 73.0548
    },
    "contactPhone": "+92-372-1838143",
    "consultationFee": 1400,
    "rating": 4.3,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced General Physician serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "ZN",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-030",
    "name": "Dr. Nadia Ijaz",
    "specialty": "General Physician",
    "clinicName": "Ijaz Physician Clinic",
    "coordinates": {
      "lat": 33.6912,
      "lng": 73.0377
    },
    "contactPhone": "+92-359-1398635",
    "consultationFee": 2600,
    "rating": 4.9,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced General Physician serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "NI",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-031",
    "name": "Dr. Tariq Akhtar",
    "specialty": "Cardiologist",
    "clinicName": "Akhtar Cardiologist Clinic",
    "coordinates": {
      "lat": 33.6956,
      "lng": 73.0522
    },
    "contactPhone": "+92-364-7865154",
    "consultationFee": 2900,
    "rating": 4,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Cardiologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "TA",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-032",
    "name": "Dr. Nasreen Memon",
    "specialty": "Cardiologist",
    "clinicName": "Memon Cardiologist Clinic",
    "coordinates": {
      "lat": 33.6893,
      "lng": 73.0677
    },
    "contactPhone": "+92-383-9689367",
    "consultationFee": 2200,
    "rating": 4.9,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Cardiologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "NM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-033",
    "name": "Dr. Sadia Mengal",
    "specialty": "Dermatologist",
    "clinicName": "Mengal Dermatologist Clinic",
    "coordinates": {
      "lat": 33.6995,
      "lng": 73.0583
    },
    "contactPhone": "+92-381-6437098",
    "consultationFee": 1600,
    "rating": 4.8,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Dermatologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-034",
    "name": "Dr. Saira Afridi",
    "specialty": "Dermatologist",
    "clinicName": "Afridi Dermatologist Clinic",
    "coordinates": {
      "lat": 33.6948,
      "lng": 73.0366
    },
    "contactPhone": "+92-352-9270823",
    "consultationFee": 3000,
    "rating": 4.8,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Dermatologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "SA",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-035",
    "name": "Dr. Farhan Yousuf",
    "specialty": "Neurologist",
    "clinicName": "Yousuf Neurologist Clinic",
    "coordinates": {
      "lat": 33.679,
      "lng": 73.0494
    },
    "contactPhone": "+92-347-6364642",
    "consultationFee": 3100,
    "rating": 4.6,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Neurologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "FY",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-036",
    "name": "Dr. Zafar Yousuf",
    "specialty": "Neurologist",
    "clinicName": "Yousuf Neurologist Clinic",
    "coordinates": {
      "lat": 33.709,
      "lng": 73.051
    },
    "contactPhone": "+92-396-6464975",
    "consultationFee": 1100,
    "rating": 4.6,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Neurologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "ZY",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-037",
    "name": "Dr. Hamid Malik",
    "specialty": "Pediatrician",
    "clinicName": "Malik Pediatrician Clinic",
    "coordinates": {
      "lat": 33.697,
      "lng": 73.0433
    },
    "contactPhone": "+92-330-8589561",
    "consultationFee": 3500,
    "rating": 4.4,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Pediatrician serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "HM",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-038",
    "name": "Dr. Bilal Soomro",
    "specialty": "Pediatrician",
    "clinicName": "Soomro Pediatrician Clinic",
    "coordinates": {
      "lat": 33.6921,
      "lng": 73.0437
    },
    "contactPhone": "+92-331-9034651",
    "consultationFee": 2900,
    "rating": 4.4,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Pediatrician serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "BS",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-039",
    "name": "Dr. Naeem Sheikh",
    "specialty": "Gynecologist",
    "clinicName": "Sheikh Gynecologist Clinic",
    "coordinates": {
      "lat": 33.688,
      "lng": 73.0236
    },
    "contactPhone": "+92-325-6476057",
    "consultationFee": 2100,
    "rating": 4.1,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Gynecologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "NS",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-040",
    "name": "Dr. Imran Tariq",
    "specialty": "Gynecologist",
    "clinicName": "Tariq Gynecologist Clinic",
    "coordinates": {
      "lat": 33.6672,
      "lng": 73.0589
    },
    "contactPhone": "+92-349-6752072",
    "consultationFee": 1400,
    "rating": 4.1,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Gynecologist serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "IT",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-041",
    "name": "Dr. Sadia Gul",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Gul Surgeon Clinic",
    "coordinates": {
      "lat": 33.6599,
      "lng": 73.0674
    },
    "contactPhone": "+92-384-4930763",
    "consultationFee": 2300,
    "rating": 4,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Orthopedic Surgeon serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "SG",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-042",
    "name": "Dr. Huma Ijaz",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ijaz Surgeon Clinic",
    "coordinates": {
      "lat": 33.6786,
      "lng": 73.0403
    },
    "contactPhone": "+92-344-3384707",
    "consultationFee": 3300,
    "rating": 4.5,
    "neighborhood": "Central Islamabad",
    "city": "Islamabad",
    "bio": "Experienced Orthopedic Surgeon serving the Islamabad community with state-of-the-art care and treatments.",
    "avatar": "HI",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-043",
    "name": "Dr. Rabia Abbas",
    "specialty": "General Physician",
    "clinicName": "Abbas Physician Clinic",
    "coordinates": {
      "lat": 33.5405,
      "lng": 73.0356
    },
    "contactPhone": "+92-369-5937520",
    "consultationFee": 4500,
    "rating": 4.9,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced General Physician serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "RA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-044",
    "name": "Dr. Fatima Cheema",
    "specialty": "General Physician",
    "clinicName": "Cheema Physician Clinic",
    "coordinates": {
      "lat": 33.5874,
      "lng": 73.0085
    },
    "contactPhone": "+92-358-1678353",
    "consultationFee": 3400,
    "rating": 4.5,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced General Physician serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "FC",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-045",
    "name": "Dr. Fatima Hussain",
    "specialty": "Cardiologist",
    "clinicName": "Hussain Cardiologist Clinic",
    "coordinates": {
      "lat": 33.5861,
      "lng": 73.0093
    },
    "contactPhone": "+92-331-9741039",
    "consultationFee": 3800,
    "rating": 4.2,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Cardiologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "FH",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-046",
    "name": "Dr. Nadia Shah",
    "specialty": "Cardiologist",
    "clinicName": "Shah Cardiologist Clinic",
    "coordinates": {
      "lat": 33.5453,
      "lng": 73.0256
    },
    "contactPhone": "+92-363-1365072",
    "consultationFee": 3200,
    "rating": 4.1,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Cardiologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "NS",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-047",
    "name": "Dr. Sana Butt",
    "specialty": "Dermatologist",
    "clinicName": "Butt Dermatologist Clinic",
    "coordinates": {
      "lat": 33.5802,
      "lng": 72.993
    },
    "contactPhone": "+92-340-8012889",
    "consultationFee": 1500,
    "rating": 4.3,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Dermatologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "SB",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-048",
    "name": "Dr. Fatima Tarrar",
    "specialty": "Dermatologist",
    "clinicName": "Tarrar Dermatologist Clinic",
    "coordinates": {
      "lat": 33.5555,
      "lng": 73.0166
    },
    "contactPhone": "+92-339-8075301",
    "consultationFee": 1000,
    "rating": 4,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Dermatologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "FT",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-049",
    "name": "Dr. Tahir Abbas",
    "specialty": "Neurologist",
    "clinicName": "Abbas Neurologist Clinic",
    "coordinates": {
      "lat": 33.5774,
      "lng": 73.0298
    },
    "contactPhone": "+92-333-2193242",
    "consultationFee": 3000,
    "rating": 4.4,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Neurologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "TA",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-050",
    "name": "Dr. Asif Malik",
    "specialty": "Neurologist",
    "clinicName": "Malik Neurologist Clinic",
    "coordinates": {
      "lat": 33.5548,
      "lng": 72.9971
    },
    "contactPhone": "+92-387-5128603",
    "consultationFee": 3100,
    "rating": 4.8,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Neurologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "AM",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-051",
    "name": "Dr. Saira Akram",
    "specialty": "Pediatrician",
    "clinicName": "Akram Pediatrician Clinic",
    "coordinates": {
      "lat": 33.565,
      "lng": 73.0261
    },
    "contactPhone": "+92-391-6455758",
    "consultationFee": 1200,
    "rating": 4.4,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Pediatrician serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "SA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-052",
    "name": "Dr. Asim Gondal",
    "specialty": "Pediatrician",
    "clinicName": "Gondal Pediatrician Clinic",
    "coordinates": {
      "lat": 33.5779,
      "lng": 73.0163
    },
    "contactPhone": "+92-308-6614485",
    "consultationFee": 4800,
    "rating": 4,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Pediatrician serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "AG",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-053",
    "name": "Dr. Usman Mehmood",
    "specialty": "Gynecologist",
    "clinicName": "Mehmood Gynecologist Clinic",
    "coordinates": {
      "lat": 33.5482,
      "lng": 73.0402
    },
    "contactPhone": "+92-368-1997743",
    "consultationFee": 4600,
    "rating": 4.7,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Gynecologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "UM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-054",
    "name": "Dr. Shahid Mustafa",
    "specialty": "Gynecologist",
    "clinicName": "Mustafa Gynecologist Clinic",
    "coordinates": {
      "lat": 33.5429,
      "lng": 72.996
    },
    "contactPhone": "+92-394-8635552",
    "consultationFee": 2300,
    "rating": 4.3,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Gynecologist serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-055",
    "name": "Dr. Adnan Ali",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ali Surgeon Clinic",
    "coordinates": {
      "lat": 33.563,
      "lng": 73.0228
    },
    "contactPhone": "+92-353-1915378",
    "consultationFee": 4600,
    "rating": 4.5,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Orthopedic Surgeon serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "AA",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-056",
    "name": "Dr. Zafar Ali",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ali Surgeon Clinic",
    "coordinates": {
      "lat": 33.569,
      "lng": 73.0364
    },
    "contactPhone": "+92-337-1195186",
    "consultationFee": 1400,
    "rating": 4.5,
    "neighborhood": "Central Rawalpindi",
    "city": "Rawalpindi",
    "bio": "Experienced Orthopedic Surgeon serving the Rawalpindi community with state-of-the-art care and treatments.",
    "avatar": "ZA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-057",
    "name": "Dr. Rukhsana Chaudhry",
    "specialty": "General Physician",
    "clinicName": "Chaudhry Physician Clinic",
    "coordinates": {
      "lat": 34.0056,
      "lng": 71.5338
    },
    "contactPhone": "+92-305-1603070",
    "consultationFee": 4200,
    "rating": 4.3,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced General Physician serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "RC",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-058",
    "name": "Dr. Zahid Rahman",
    "specialty": "General Physician",
    "clinicName": "Rahman Physician Clinic",
    "coordinates": {
      "lat": 34.0364,
      "lng": 71.546
    },
    "contactPhone": "+92-322-6823907",
    "consultationFee": 1300,
    "rating": 4.1,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced General Physician serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "ZR",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-059",
    "name": "Dr. Tahir Malik",
    "specialty": "Cardiologist",
    "clinicName": "Malik Cardiologist Clinic",
    "coordinates": {
      "lat": 34.0096,
      "lng": 71.5112
    },
    "contactPhone": "+92-313-7395929",
    "consultationFee": 1800,
    "rating": 4.1,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Cardiologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "TM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-060",
    "name": "Dr. Huma Akram",
    "specialty": "Cardiologist",
    "clinicName": "Akram Cardiologist Clinic",
    "coordinates": {
      "lat": 33.9958,
      "lng": 71.5346
    },
    "contactPhone": "+92-383-1717938",
    "consultationFee": 4600,
    "rating": 4.3,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Cardiologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "HA",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-061",
    "name": "Dr. Hina Shah",
    "specialty": "Dermatologist",
    "clinicName": "Shah Dermatologist Clinic",
    "coordinates": {
      "lat": 33.9972,
      "lng": 71.5142
    },
    "contactPhone": "+92-318-3243242",
    "consultationFee": 3800,
    "rating": 4.3,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Dermatologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "HS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-062",
    "name": "Dr. Bushra Memon",
    "specialty": "Dermatologist",
    "clinicName": "Memon Dermatologist Clinic",
    "coordinates": {
      "lat": 34.0063,
      "lng": 71.5393
    },
    "contactPhone": "+92-399-8678852",
    "consultationFee": 4000,
    "rating": 4,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Dermatologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "BM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-063",
    "name": "Dr. Asim Akram",
    "specialty": "Neurologist",
    "clinicName": "Akram Neurologist Clinic",
    "coordinates": {
      "lat": 33.9948,
      "lng": 71.5235
    },
    "contactPhone": "+92-338-1834681",
    "consultationFee": 2300,
    "rating": 4.5,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Neurologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "AA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-064",
    "name": "Dr. Zafar Khan",
    "specialty": "Neurologist",
    "clinicName": "Khan Neurologist Clinic",
    "coordinates": {
      "lat": 34.0046,
      "lng": 71.5196
    },
    "contactPhone": "+92-316-8700253",
    "consultationFee": 4400,
    "rating": 4.3,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Neurologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "ZK",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-065",
    "name": "Dr. Sana Mirza",
    "specialty": "Pediatrician",
    "clinicName": "Mirza Pediatrician Clinic",
    "coordinates": {
      "lat": 34.0011,
      "lng": 71.5424
    },
    "contactPhone": "+92-349-7545279",
    "consultationFee": 2700,
    "rating": 4,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Pediatrician serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-066",
    "name": "Dr. Nadia Ijaz",
    "specialty": "Pediatrician",
    "clinicName": "Ijaz Pediatrician Clinic",
    "coordinates": {
      "lat": 34.0231,
      "lng": 71.5252
    },
    "contactPhone": "+92-322-3622181",
    "consultationFee": 4000,
    "rating": 4.3,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Pediatrician serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "NI",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-067",
    "name": "Dr. Tahir Sial",
    "specialty": "Gynecologist",
    "clinicName": "Sial Gynecologist Clinic",
    "coordinates": {
      "lat": 34.0202,
      "lng": 71.5118
    },
    "contactPhone": "+92-370-6848019",
    "consultationFee": 1500,
    "rating": 4.5,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Gynecologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "TS",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-068",
    "name": "Dr. Fatima Naqvi",
    "specialty": "Gynecologist",
    "clinicName": "Naqvi Gynecologist Clinic",
    "coordinates": {
      "lat": 34.0256,
      "lng": 71.5331
    },
    "contactPhone": "+92-328-7094218",
    "consultationFee": 4600,
    "rating": 4.8,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Gynecologist serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "FN",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-069",
    "name": "Dr. Aisha Memon",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Memon Surgeon Clinic",
    "coordinates": {
      "lat": 34.0198,
      "lng": 71.5244
    },
    "contactPhone": "+92-354-1818375",
    "consultationFee": 3500,
    "rating": 4.6,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Orthopedic Surgeon serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "AM",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-070",
    "name": "Dr. Asim Butt",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Butt Surgeon Clinic",
    "coordinates": {
      "lat": 34.0196,
      "lng": 71.5493
    },
    "contactPhone": "+92-333-3503268",
    "consultationFee": 2600,
    "rating": 4.1,
    "neighborhood": "Central Peshawar",
    "city": "Peshawar",
    "bio": "Experienced Orthopedic Surgeon serving the Peshawar community with state-of-the-art care and treatments.",
    "avatar": "AB",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-071",
    "name": "Dr. Hina Akram",
    "specialty": "General Physician",
    "clinicName": "Akram Physician Clinic",
    "coordinates": {
      "lat": 30.1945,
      "lng": 66.9547
    },
    "contactPhone": "+92-384-9258581",
    "consultationFee": 4300,
    "rating": 4,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced General Physician serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "HA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-072",
    "name": "Dr. Zahid Cheema",
    "specialty": "General Physician",
    "clinicName": "Cheema Physician Clinic",
    "coordinates": {
      "lat": 30.1572,
      "lng": 66.963
    },
    "contactPhone": "+92-340-3646649",
    "consultationFee": 2000,
    "rating": 4.7,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced General Physician serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "ZC",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-073",
    "name": "Dr. Adnan Iqbal",
    "specialty": "Cardiologist",
    "clinicName": "Iqbal Cardiologist Clinic",
    "coordinates": {
      "lat": 30.1879,
      "lng": 66.9643
    },
    "contactPhone": "+92-364-6044739",
    "consultationFee": 1500,
    "rating": 4.5,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Cardiologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "AI",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-074",
    "name": "Dr. Mehwish Ijaz",
    "specialty": "Cardiologist",
    "clinicName": "Ijaz Cardiologist Clinic",
    "coordinates": {
      "lat": 30.1835,
      "lng": 66.9679
    },
    "contactPhone": "+92-397-6091577",
    "consultationFee": 3600,
    "rating": 4.5,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Cardiologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "MI",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-075",
    "name": "Dr. Liaquat Ahmed",
    "specialty": "Dermatologist",
    "clinicName": "Ahmed Dermatologist Clinic",
    "coordinates": {
      "lat": 30.2009,
      "lng": 66.9711
    },
    "contactPhone": "+92-310-4370386",
    "consultationFee": 2000,
    "rating": 4.9,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Dermatologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "LA",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-076",
    "name": "Dr. Aisha Sial",
    "specialty": "Dermatologist",
    "clinicName": "Sial Dermatologist Clinic",
    "coordinates": {
      "lat": 30.1565,
      "lng": 66.9997
    },
    "contactPhone": "+92-348-5551804",
    "consultationFee": 2200,
    "rating": 4.6,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Dermatologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-077",
    "name": "Dr. Samina Butt",
    "specialty": "Neurologist",
    "clinicName": "Butt Neurologist Clinic",
    "coordinates": {
      "lat": 30.1558,
      "lng": 66.9504
    },
    "contactPhone": "+92-312-3520197",
    "consultationFee": 3700,
    "rating": 4.6,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Neurologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "SB",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-078",
    "name": "Dr. Farhan Hussain",
    "specialty": "Neurologist",
    "clinicName": "Hussain Neurologist Clinic",
    "coordinates": {
      "lat": 30.1968,
      "lng": 66.9839
    },
    "contactPhone": "+92-308-5531173",
    "consultationFee": 4600,
    "rating": 4.7,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Neurologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "FH",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-079",
    "name": "Dr. Farhan Sial",
    "specialty": "Pediatrician",
    "clinicName": "Sial Pediatrician Clinic",
    "coordinates": {
      "lat": 30.1929,
      "lng": 66.9709
    },
    "contactPhone": "+92-338-2731085",
    "consultationFee": 3300,
    "rating": 4.6,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Pediatrician serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "FS",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-080",
    "name": "Dr. Tariq Memon",
    "specialty": "Pediatrician",
    "clinicName": "Memon Pediatrician Clinic",
    "coordinates": {
      "lat": 30.1642,
      "lng": 66.9927
    },
    "contactPhone": "+92-312-2078184",
    "consultationFee": 2000,
    "rating": 4.8,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Pediatrician serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "TM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-081",
    "name": "Dr. Bushra Raza",
    "specialty": "Gynecologist",
    "clinicName": "Raza Gynecologist Clinic",
    "coordinates": {
      "lat": 30.1617,
      "lng": 66.9918
    },
    "contactPhone": "+92-361-9736047",
    "consultationFee": 4100,
    "rating": 4.9,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Gynecologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "BR",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-082",
    "name": "Dr. Shafiq Qureshi",
    "specialty": "Gynecologist",
    "clinicName": "Qureshi Gynecologist Clinic",
    "coordinates": {
      "lat": 30.2006,
      "lng": 66.9606
    },
    "contactPhone": "+92-322-2832314",
    "consultationFee": 1700,
    "rating": 4,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Gynecologist serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "SQ",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-083",
    "name": "Dr. Khalid Sial",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Sial Surgeon Clinic",
    "coordinates": {
      "lat": 30.171,
      "lng": 66.9648
    },
    "contactPhone": "+92-375-5961168",
    "consultationFee": 3100,
    "rating": 4.3,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Orthopedic Surgeon serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "KS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-084",
    "name": "Dr. Irfan Tarrar",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Tarrar Surgeon Clinic",
    "coordinates": {
      "lat": 30.1946,
      "lng": 66.9761
    },
    "contactPhone": "+92-396-1219629",
    "consultationFee": 4400,
    "rating": 4.5,
    "neighborhood": "Central Quetta",
    "city": "Quetta",
    "bio": "Experienced Orthopedic Surgeon serving the Quetta community with state-of-the-art care and treatments.",
    "avatar": "IT",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-085",
    "name": "Dr. Nadia Sheikh",
    "specialty": "General Physician",
    "clinicName": "Sheikh Physician Clinic",
    "coordinates": {
      "lat": 30.1501,
      "lng": 71.5037
    },
    "contactPhone": "+92-372-7770805",
    "consultationFee": 3500,
    "rating": 4.2,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced General Physician serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "NS",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-086",
    "name": "Dr. Shahid Mahmood",
    "specialty": "General Physician",
    "clinicName": "Mahmood Physician Clinic",
    "coordinates": {
      "lat": 30.1783,
      "lng": 71.5206
    },
    "contactPhone": "+92-388-9611215",
    "consultationFee": 1200,
    "rating": 5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced General Physician serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-087",
    "name": "Dr. Asim Sultani",
    "specialty": "Cardiologist",
    "clinicName": "Sultani Cardiologist Clinic",
    "coordinates": {
      "lat": 30.144,
      "lng": 71.5101
    },
    "contactPhone": "+92-332-4979841",
    "consultationFee": 1600,
    "rating": 4.6,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Cardiologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-088",
    "name": "Dr. Faisal Tarrar",
    "specialty": "Cardiologist",
    "clinicName": "Tarrar Cardiologist Clinic",
    "coordinates": {
      "lat": 30.1665,
      "lng": 71.535
    },
    "contactPhone": "+92-341-8043569",
    "consultationFee": 2500,
    "rating": 4.6,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Cardiologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "FT",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-089",
    "name": "Dr. Usman Khalid",
    "specialty": "Dermatologist",
    "clinicName": "Khalid Dermatologist Clinic",
    "coordinates": {
      "lat": 30.1527,
      "lng": 71.5364
    },
    "contactPhone": "+92-324-7037242",
    "consultationFee": 3100,
    "rating": 4.5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Dermatologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "UK",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-090",
    "name": "Dr. Arshad Mustafa",
    "specialty": "Dermatologist",
    "clinicName": "Mustafa Dermatologist Clinic",
    "coordinates": {
      "lat": 30.1371,
      "lng": 71.5028
    },
    "contactPhone": "+92-392-7651732",
    "consultationFee": 1200,
    "rating": 4.8,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Dermatologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "AM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-091",
    "name": "Dr. Rafiq Ghani",
    "specialty": "Neurologist",
    "clinicName": "Ghani Neurologist Clinic",
    "coordinates": {
      "lat": 30.1573,
      "lng": 71.5386
    },
    "contactPhone": "+92-360-4644031",
    "consultationFee": 4300,
    "rating": 5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Neurologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "RG",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-092",
    "name": "Dr. Bushra Ali",
    "specialty": "Neurologist",
    "clinicName": "Ali Neurologist Clinic",
    "coordinates": {
      "lat": 30.1447,
      "lng": 71.5391
    },
    "contactPhone": "+92-353-4026400",
    "consultationFee": 1700,
    "rating": 4.5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Neurologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "BA",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-093",
    "name": "Dr. Saira Mengal",
    "specialty": "Pediatrician",
    "clinicName": "Mengal Pediatrician Clinic",
    "coordinates": {
      "lat": 30.1462,
      "lng": 71.5073
    },
    "contactPhone": "+92-317-9623657",
    "consultationFee": 2500,
    "rating": 4.5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Pediatrician serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-094",
    "name": "Dr. Yasmin Qureshi",
    "specialty": "Pediatrician",
    "clinicName": "Qureshi Pediatrician Clinic",
    "coordinates": {
      "lat": 30.1728,
      "lng": 71.5183
    },
    "contactPhone": "+92-381-1228446",
    "consultationFee": 2700,
    "rating": 4,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Pediatrician serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "YQ",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-095",
    "name": "Dr. Khalid Jokhio",
    "specialty": "Gynecologist",
    "clinicName": "Jokhio Gynecologist Clinic",
    "coordinates": {
      "lat": 30.1454,
      "lng": 71.5471
    },
    "contactPhone": "+92-335-8513442",
    "consultationFee": 4000,
    "rating": 4.6,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Gynecologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "KJ",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-096",
    "name": "Dr. Sana Haqqani",
    "specialty": "Gynecologist",
    "clinicName": "Haqqani Gynecologist Clinic",
    "coordinates": {
      "lat": 30.1389,
      "lng": 71.5047
    },
    "contactPhone": "+92-316-1948879",
    "consultationFee": 4300,
    "rating": 4.7,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Gynecologist serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "SH",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-097",
    "name": "Dr. Rukhsana Soomro",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Soomro Surgeon Clinic",
    "coordinates": {
      "lat": 30.1354,
      "lng": 71.5109
    },
    "contactPhone": "+92-325-9647958",
    "consultationFee": 3600,
    "rating": 5,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Orthopedic Surgeon serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "RS",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-098",
    "name": "Dr. Zafar Hussain",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Hussain Surgeon Clinic",
    "coordinates": {
      "lat": 30.1389,
      "lng": 71.548
    },
    "contactPhone": "+92-353-7315794",
    "consultationFee": 1600,
    "rating": 4.2,
    "neighborhood": "Central Multan",
    "city": "Multan",
    "bio": "Experienced Orthopedic Surgeon serving the Multan community with state-of-the-art care and treatments.",
    "avatar": "ZH",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-099",
    "name": "Dr. Hina Mehmood",
    "specialty": "General Physician",
    "clinicName": "Mehmood Physician Clinic",
    "coordinates": {
      "lat": 31.4485,
      "lng": 73.114
    },
    "contactPhone": "+92-345-1536279",
    "consultationFee": 2100,
    "rating": 4.9,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced General Physician serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "HM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-100",
    "name": "Dr. Aisha Cheema",
    "specialty": "General Physician",
    "clinicName": "Cheema Physician Clinic",
    "coordinates": {
      "lat": 31.4544,
      "lng": 73.1175
    },
    "contactPhone": "+92-392-7455916",
    "consultationFee": 2400,
    "rating": 4.5,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced General Physician serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "AC",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-101",
    "name": "Dr. Hina Haqqani",
    "specialty": "Cardiologist",
    "clinicName": "Haqqani Cardiologist Clinic",
    "coordinates": {
      "lat": 31.4559,
      "lng": 73.1127
    },
    "contactPhone": "+92-323-4395696",
    "consultationFee": 2600,
    "rating": 4.4,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Cardiologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "HH",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-102",
    "name": "Dr. Fatima Malik",
    "specialty": "Cardiologist",
    "clinicName": "Malik Cardiologist Clinic",
    "coordinates": {
      "lat": 31.466,
      "lng": 73.1405
    },
    "contactPhone": "+92-383-3202449",
    "consultationFee": 2800,
    "rating": 4.2,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Cardiologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "FM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-103",
    "name": "Dr. Mehwish Sheikh",
    "specialty": "Dermatologist",
    "clinicName": "Sheikh Dermatologist Clinic",
    "coordinates": {
      "lat": 31.4422,
      "lng": 73.1181
    },
    "contactPhone": "+92-376-3793440",
    "consultationFee": 1300,
    "rating": 4.5,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Dermatologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "MS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-104",
    "name": "Dr. Yasmin Nawaz",
    "specialty": "Dermatologist",
    "clinicName": "Nawaz Dermatologist Clinic",
    "coordinates": {
      "lat": 31.4698,
      "lng": 73.1324
    },
    "contactPhone": "+92-314-5868269",
    "consultationFee": 2000,
    "rating": 4.4,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Dermatologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "YN",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-105",
    "name": "Dr. Hamid Ali",
    "specialty": "Neurologist",
    "clinicName": "Ali Neurologist Clinic",
    "coordinates": {
      "lat": 31.4588,
      "lng": 73.1533
    },
    "contactPhone": "+92-344-5970676",
    "consultationFee": 1100,
    "rating": 4.6,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Neurologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "HA",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-106",
    "name": "Dr. Shahnaz Gondal",
    "specialty": "Neurologist",
    "clinicName": "Gondal Neurologist Clinic",
    "coordinates": {
      "lat": 31.4434,
      "lng": 73.1534
    },
    "contactPhone": "+92-318-3060237",
    "consultationFee": 2600,
    "rating": 4.5,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Neurologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "SG",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-107",
    "name": "Dr. Bilal Sial",
    "specialty": "Pediatrician",
    "clinicName": "Sial Pediatrician Clinic",
    "coordinates": {
      "lat": 31.4725,
      "lng": 73.1549
    },
    "contactPhone": "+92-350-7903066",
    "consultationFee": 1500,
    "rating": 4,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Pediatrician serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "BS",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-108",
    "name": "Dr. Imran Baloch",
    "specialty": "Pediatrician",
    "clinicName": "Baloch Pediatrician Clinic",
    "coordinates": {
      "lat": 31.4265,
      "lng": 73.1554
    },
    "contactPhone": "+92-390-2632679",
    "consultationFee": 3300,
    "rating": 4.6,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Pediatrician serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "IB",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-109",
    "name": "Dr. Naeem Soomro",
    "specialty": "Gynecologist",
    "clinicName": "Soomro Gynecologist Clinic",
    "coordinates": {
      "lat": 31.4583,
      "lng": 73.1586
    },
    "contactPhone": "+92-300-5069082",
    "consultationFee": 2000,
    "rating": 4.8,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Gynecologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "NS",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-110",
    "name": "Dr. Shahnaz Sheikh",
    "specialty": "Gynecologist",
    "clinicName": "Sheikh Gynecologist Clinic",
    "coordinates": {
      "lat": 31.4572,
      "lng": 73.114
    },
    "contactPhone": "+92-324-8362360",
    "consultationFee": 1300,
    "rating": 4.2,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Gynecologist serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "SS",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-111",
    "name": "Dr. Yasmin Jokhio",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Jokhio Surgeon Clinic",
    "coordinates": {
      "lat": 31.4466,
      "lng": 73.1524
    },
    "contactPhone": "+92-381-4080280",
    "consultationFee": 1400,
    "rating": 4.2,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Orthopedic Surgeon serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "YJ",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-112",
    "name": "Dr. Rafiq Mustafa",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Mustafa Surgeon Clinic",
    "coordinates": {
      "lat": 31.4425,
      "lng": 73.1382
    },
    "contactPhone": "+92-355-5559196",
    "consultationFee": 4100,
    "rating": 4.9,
    "neighborhood": "Central Faisalabad",
    "city": "Faisalabad",
    "bio": "Experienced Orthopedic Surgeon serving the Faisalabad community with state-of-the-art care and treatments.",
    "avatar": "RM",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-113",
    "name": "Dr. Waseem Chaudhry",
    "specialty": "General Physician",
    "clinicName": "Chaudhry Physician Clinic",
    "coordinates": {
      "lat": 25.3904,
      "lng": 68.3536
    },
    "contactPhone": "+92-372-1649546",
    "consultationFee": 1700,
    "rating": 4.5,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced General Physician serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "WC",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-114",
    "name": "Dr. Ghulam Butt",
    "specialty": "General Physician",
    "clinicName": "Butt Physician Clinic",
    "coordinates": {
      "lat": 25.4093,
      "lng": 68.3461
    },
    "contactPhone": "+92-351-4077465",
    "consultationFee": 2900,
    "rating": 4.2,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced General Physician serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "GB",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-115",
    "name": "Dr. Kamran Chaudhry",
    "specialty": "Cardiologist",
    "clinicName": "Chaudhry Cardiologist Clinic",
    "coordinates": {
      "lat": 25.3849,
      "lng": 68.3826
    },
    "contactPhone": "+92-310-7988205",
    "consultationFee": 3800,
    "rating": 4.8,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Cardiologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "KC",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-116",
    "name": "Dr. Adnan Sultani",
    "specialty": "Cardiologist",
    "clinicName": "Sultani Cardiologist Clinic",
    "coordinates": {
      "lat": 25.3948,
      "lng": 68.3762
    },
    "contactPhone": "+92-311-1244778",
    "consultationFee": 4700,
    "rating": 4.9,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Cardiologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-117",
    "name": "Dr. Tahir Soomro",
    "specialty": "Dermatologist",
    "clinicName": "Soomro Dermatologist Clinic",
    "coordinates": {
      "lat": 25.3983,
      "lng": 68.3814
    },
    "contactPhone": "+92-327-3720331",
    "consultationFee": 4400,
    "rating": 4.7,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Dermatologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "TS",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-118",
    "name": "Dr. Shafiq Akhtar",
    "specialty": "Dermatologist",
    "clinicName": "Akhtar Dermatologist Clinic",
    "coordinates": {
      "lat": 25.4055,
      "lng": 68.3668
    },
    "contactPhone": "+92-324-1786265",
    "consultationFee": 1000,
    "rating": 4.4,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Dermatologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "SA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-119",
    "name": "Dr. Arshad Rahman",
    "specialty": "Neurologist",
    "clinicName": "Rahman Neurologist Clinic",
    "coordinates": {
      "lat": 25.3921,
      "lng": 68.3785
    },
    "contactPhone": "+92-392-2600975",
    "consultationFee": 2300,
    "rating": 4.8,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Neurologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "AR",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-120",
    "name": "Dr. Zafar Shah",
    "specialty": "Neurologist",
    "clinicName": "Shah Neurologist Clinic",
    "coordinates": {
      "lat": 25.3859,
      "lng": 68.3701
    },
    "contactPhone": "+92-328-1701431",
    "consultationFee": 2800,
    "rating": 4.1,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Neurologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "ZS",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-121",
    "name": "Dr. Pervez Sial",
    "specialty": "Pediatrician",
    "clinicName": "Sial Pediatrician Clinic",
    "coordinates": {
      "lat": 25.4016,
      "lng": 68.3813
    },
    "contactPhone": "+92-372-6409594",
    "consultationFee": 2000,
    "rating": 4.7,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Pediatrician serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "PS",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-122",
    "name": "Dr. Rukhsana Ali",
    "specialty": "Pediatrician",
    "clinicName": "Ali Pediatrician Clinic",
    "coordinates": {
      "lat": 25.3877,
      "lng": 68.3364
    },
    "contactPhone": "+92-335-6544420",
    "consultationFee": 3000,
    "rating": 4.4,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Pediatrician serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "RA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-123",
    "name": "Dr. Nadia Yousuf",
    "specialty": "Gynecologist",
    "clinicName": "Yousuf Gynecologist Clinic",
    "coordinates": {
      "lat": 25.4026,
      "lng": 68.3548
    },
    "contactPhone": "+92-385-8001307",
    "consultationFee": 3000,
    "rating": 4.3,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Gynecologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "NY",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-124",
    "name": "Dr. Rabia Qureshi",
    "specialty": "Gynecologist",
    "clinicName": "Qureshi Gynecologist Clinic",
    "coordinates": {
      "lat": 25.3779,
      "lng": 68.3534
    },
    "contactPhone": "+92-312-6013978",
    "consultationFee": 3000,
    "rating": 5,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Gynecologist serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "RQ",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-125",
    "name": "Dr. Rukhsana Sultani",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Sultani Surgeon Clinic",
    "coordinates": {
      "lat": 25.3891,
      "lng": 68.3781
    },
    "contactPhone": "+92-391-7707282",
    "consultationFee": 1400,
    "rating": 4.2,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Orthopedic Surgeon serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "RS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-126",
    "name": "Dr. Asad Memon",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Memon Surgeon Clinic",
    "coordinates": {
      "lat": 25.4206,
      "lng": 68.3585
    },
    "contactPhone": "+92-346-4902559",
    "consultationFee": 4000,
    "rating": 4.3,
    "neighborhood": "Central Hyderabad",
    "city": "Hyderabad",
    "bio": "Experienced Orthopedic Surgeon serving the Hyderabad community with state-of-the-art care and treatments.",
    "avatar": "AM",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-127",
    "name": "Dr. Rabia Ali",
    "specialty": "General Physician",
    "clinicName": "Ali Physician Clinic",
    "coordinates": {
      "lat": 32.5078,
      "lng": 74.5454
    },
    "contactPhone": "+92-336-9630938",
    "consultationFee": 1200,
    "rating": 4.5,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced General Physician serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "RA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-128",
    "name": "Dr. Ghulam Chaudhry",
    "specialty": "General Physician",
    "clinicName": "Chaudhry Physician Clinic",
    "coordinates": {
      "lat": 32.5192,
      "lng": 74.5105
    },
    "contactPhone": "+92-342-4401986",
    "consultationFee": 1200,
    "rating": 4.2,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced General Physician serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "GC",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-129",
    "name": "Dr. Aisha Rind",
    "specialty": "Cardiologist",
    "clinicName": "Rind Cardiologist Clinic",
    "coordinates": {
      "lat": 32.4936,
      "lng": 74.504
    },
    "contactPhone": "+92-334-2546387",
    "consultationFee": 3100,
    "rating": 4.1,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Cardiologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "AR",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-130",
    "name": "Dr. Adnan Nawaz",
    "specialty": "Cardiologist",
    "clinicName": "Nawaz Cardiologist Clinic",
    "coordinates": {
      "lat": 32.5051,
      "lng": 74.5273
    },
    "contactPhone": "+92-320-7176473",
    "consultationFee": 2700,
    "rating": 4.4,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Cardiologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "AN",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-131",
    "name": "Dr. Farhan Nawaz",
    "specialty": "Dermatologist",
    "clinicName": "Nawaz Dermatologist Clinic",
    "coordinates": {
      "lat": 32.4805,
      "lng": 74.5115
    },
    "contactPhone": "+92-351-5300558",
    "consultationFee": 3100,
    "rating": 4.7,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Dermatologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "FN",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-132",
    "name": "Dr. Naeem Abbas",
    "specialty": "Dermatologist",
    "clinicName": "Abbas Dermatologist Clinic",
    "coordinates": {
      "lat": 32.4779,
      "lng": 74.5364
    },
    "contactPhone": "+92-321-7290406",
    "consultationFee": 4200,
    "rating": 4.1,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Dermatologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "NA",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-133",
    "name": "Dr. Adnan Haqqani",
    "specialty": "Neurologist",
    "clinicName": "Haqqani Neurologist Clinic",
    "coordinates": {
      "lat": 32.4746,
      "lng": 74.5459
    },
    "contactPhone": "+92-365-2186163",
    "consultationFee": 2300,
    "rating": 4.7,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Neurologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "AH",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-134",
    "name": "Dr. Shahid Ahmed",
    "specialty": "Neurologist",
    "clinicName": "Ahmed Neurologist Clinic",
    "coordinates": {
      "lat": 32.5069,
      "lng": 74.5066
    },
    "contactPhone": "+92-376-6090401",
    "consultationFee": 2900,
    "rating": 4.1,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Neurologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "SA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-135",
    "name": "Dr. Sana Malik",
    "specialty": "Pediatrician",
    "clinicName": "Malik Pediatrician Clinic",
    "coordinates": {
      "lat": 32.4763,
      "lng": 74.5273
    },
    "contactPhone": "+92-328-5788293",
    "consultationFee": 1900,
    "rating": 4.6,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Pediatrician serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-136",
    "name": "Dr. Pervez Afridi",
    "specialty": "Pediatrician",
    "clinicName": "Afridi Pediatrician Clinic",
    "coordinates": {
      "lat": 32.495,
      "lng": 74.5391
    },
    "contactPhone": "+92-322-2880634",
    "consultationFee": 3000,
    "rating": 4.5,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Pediatrician serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "PA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-137",
    "name": "Dr. Asif Iqbal",
    "specialty": "Gynecologist",
    "clinicName": "Iqbal Gynecologist Clinic",
    "coordinates": {
      "lat": 32.4825,
      "lng": 74.4982
    },
    "contactPhone": "+92-310-4912612",
    "consultationFee": 2900,
    "rating": 4.9,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Gynecologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "AI",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-138",
    "name": "Dr. Arshad Hussain",
    "specialty": "Gynecologist",
    "clinicName": "Hussain Gynecologist Clinic",
    "coordinates": {
      "lat": 32.5152,
      "lng": 74.5024
    },
    "contactPhone": "+92-368-7551849",
    "consultationFee": 3600,
    "rating": 4.4,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Gynecologist serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "AH",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-139",
    "name": "Dr. Faisal Farooq",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Farooq Surgeon Clinic",
    "coordinates": {
      "lat": 32.5135,
      "lng": 74.5124
    },
    "contactPhone": "+92-318-3617212",
    "consultationFee": 4600,
    "rating": 5,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Orthopedic Surgeon serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "FF",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-140",
    "name": "Dr. Sana Sheikh",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Sheikh Surgeon Clinic",
    "coordinates": {
      "lat": 32.4704,
      "lng": 74.5075
    },
    "contactPhone": "+92-397-8183736",
    "consultationFee": 4500,
    "rating": 4.7,
    "neighborhood": "Central Sialkot",
    "city": "Sialkot",
    "bio": "Experienced Orthopedic Surgeon serving the Sialkot community with state-of-the-art care and treatments.",
    "avatar": "SS",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-141",
    "name": "Dr. Rukhsana Ahmed",
    "specialty": "General Physician",
    "clinicName": "Ahmed Physician Clinic",
    "coordinates": {
      "lat": 32.1865,
      "lng": 74.214
    },
    "contactPhone": "+92-383-3947115",
    "consultationFee": 2400,
    "rating": 4.4,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced General Physician serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "RA",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-142",
    "name": "Dr. Zafar Gondal",
    "specialty": "General Physician",
    "clinicName": "Gondal Physician Clinic",
    "coordinates": {
      "lat": 32.2033,
      "lng": 74.1906
    },
    "contactPhone": "+92-379-5326343",
    "consultationFee": 3200,
    "rating": 4,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced General Physician serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "ZG",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-143",
    "name": "Dr. Saira Cheema",
    "specialty": "Cardiologist",
    "clinicName": "Cheema Cardiologist Clinic",
    "coordinates": {
      "lat": 32.1746,
      "lng": 74.207
    },
    "contactPhone": "+92-391-9333260",
    "consultationFee": 2000,
    "rating": 4.4,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Cardiologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "SC",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-144",
    "name": "Dr. Aisha Sial",
    "specialty": "Cardiologist",
    "clinicName": "Sial Cardiologist Clinic",
    "coordinates": {
      "lat": 32.2035,
      "lng": 74.2075
    },
    "contactPhone": "+92-324-8020186",
    "consultationFee": 4600,
    "rating": 4,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Cardiologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-145",
    "name": "Dr. Saira Noor",
    "specialty": "Dermatologist",
    "clinicName": "Noor Dermatologist Clinic",
    "coordinates": {
      "lat": 32.2048,
      "lng": 74.2017
    },
    "contactPhone": "+92-351-8115607",
    "consultationFee": 1800,
    "rating": 4.5,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Dermatologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "SN",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-146",
    "name": "Dr. Adnan Mustafa",
    "specialty": "Dermatologist",
    "clinicName": "Mustafa Dermatologist Clinic",
    "coordinates": {
      "lat": 32.1859,
      "lng": 74.2178
    },
    "contactPhone": "+92-395-4508099",
    "consultationFee": 2400,
    "rating": 4.8,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Dermatologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "AM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-147",
    "name": "Dr. Amna Nawaz",
    "specialty": "Neurologist",
    "clinicName": "Nawaz Neurologist Clinic",
    "coordinates": {
      "lat": 32.1765,
      "lng": 74.2173
    },
    "contactPhone": "+92-323-5112608",
    "consultationFee": 2700,
    "rating": 4.7,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Neurologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "AN",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-148",
    "name": "Dr. Faisal Gul",
    "specialty": "Neurologist",
    "clinicName": "Gul Neurologist Clinic",
    "coordinates": {
      "lat": 32.2077,
      "lng": 74.1903
    },
    "contactPhone": "+92-342-1207005",
    "consultationFee": 3100,
    "rating": 4.3,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Neurologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "FG",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-149",
    "name": "Dr. Rafiq Haqqani",
    "specialty": "Pediatrician",
    "clinicName": "Haqqani Pediatrician Clinic",
    "coordinates": {
      "lat": 32.1732,
      "lng": 74.2183
    },
    "contactPhone": "+92-341-1882166",
    "consultationFee": 3300,
    "rating": 4.3,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Pediatrician serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "RH",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-150",
    "name": "Dr. Yasmin Tarrar",
    "specialty": "Pediatrician",
    "clinicName": "Tarrar Pediatrician Clinic",
    "coordinates": {
      "lat": 32.1685,
      "lng": 74.1919
    },
    "contactPhone": "+92-311-1227121",
    "consultationFee": 4000,
    "rating": 4.5,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Pediatrician serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "YT",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-151",
    "name": "Dr. Sadia Khalid",
    "specialty": "Gynecologist",
    "clinicName": "Khalid Gynecologist Clinic",
    "coordinates": {
      "lat": 32.1736,
      "lng": 74.219
    },
    "contactPhone": "+92-360-6532542",
    "consultationFee": 3000,
    "rating": 4.9,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Gynecologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "SK",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-152",
    "name": "Dr. Irfan Rahman",
    "specialty": "Gynecologist",
    "clinicName": "Rahman Gynecologist Clinic",
    "coordinates": {
      "lat": 32.166,
      "lng": 74.1761
    },
    "contactPhone": "+92-365-4105551",
    "consultationFee": 4400,
    "rating": 4.2,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Gynecologist serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "IR",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-153",
    "name": "Dr. Zafar Ali",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ali Surgeon Clinic",
    "coordinates": {
      "lat": 32.1952,
      "lng": 74.1833
    },
    "contactPhone": "+92-350-9631610",
    "consultationFee": 1400,
    "rating": 4.2,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Orthopedic Surgeon serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "ZA",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-154",
    "name": "Dr. Aisha Siddiqui",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Siddiqui Surgeon Clinic",
    "coordinates": {
      "lat": 32.1692,
      "lng": 74.1738
    },
    "contactPhone": "+92-384-8486761",
    "consultationFee": 4700,
    "rating": 4.6,
    "neighborhood": "Central Gujranwala",
    "city": "Gujranwala",
    "bio": "Experienced Orthopedic Surgeon serving the Gujranwala community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-155",
    "name": "Dr. Zafar Butt",
    "specialty": "General Physician",
    "clinicName": "Butt Physician Clinic",
    "coordinates": {
      "lat": 34.1267,
      "lng": 73.2259
    },
    "contactPhone": "+92-382-3381115",
    "consultationFee": 3100,
    "rating": 4.5,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced General Physician serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "ZB",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-156",
    "name": "Dr. Asad Ghani",
    "specialty": "General Physician",
    "clinicName": "Ghani Physician Clinic",
    "coordinates": {
      "lat": 34.1616,
      "lng": 73.215
    },
    "contactPhone": "+92-374-3502355",
    "consultationFee": 2900,
    "rating": 4.5,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced General Physician serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "AG",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-157",
    "name": "Dr. Pervez Rahman",
    "specialty": "Cardiologist",
    "clinicName": "Rahman Cardiologist Clinic",
    "coordinates": {
      "lat": 34.1335,
      "lng": 73.1921
    },
    "contactPhone": "+92-353-4900213",
    "consultationFee": 4200,
    "rating": 4.3,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Cardiologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "PR",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-158",
    "name": "Dr. Asif Farooq",
    "specialty": "Cardiologist",
    "clinicName": "Farooq Cardiologist Clinic",
    "coordinates": {
      "lat": 34.1277,
      "lng": 73.236
    },
    "contactPhone": "+92-340-7569801",
    "consultationFee": 2900,
    "rating": 4.2,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Cardiologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "AF",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-159",
    "name": "Dr. Rabia Butt",
    "specialty": "Dermatologist",
    "clinicName": "Butt Dermatologist Clinic",
    "coordinates": {
      "lat": 34.1251,
      "lng": 73.2127
    },
    "contactPhone": "+92-351-9056372",
    "consultationFee": 2300,
    "rating": 4.2,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Dermatologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "RB",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-160",
    "name": "Dr. Nadia Baloch",
    "specialty": "Dermatologist",
    "clinicName": "Baloch Dermatologist Clinic",
    "coordinates": {
      "lat": 34.1551,
      "lng": 73.2298
    },
    "contactPhone": "+92-382-2774265",
    "consultationFee": 1000,
    "rating": 4.7,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Dermatologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "NB",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-161",
    "name": "Dr. Usman Akram",
    "specialty": "Neurologist",
    "clinicName": "Akram Neurologist Clinic",
    "coordinates": {
      "lat": 34.1613,
      "lng": 73.1942
    },
    "contactPhone": "+92-362-2855346",
    "consultationFee": 2600,
    "rating": 5,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Neurologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "UA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-162",
    "name": "Dr. Bushra Yousuf",
    "specialty": "Neurologist",
    "clinicName": "Yousuf Neurologist Clinic",
    "coordinates": {
      "lat": 34.1298,
      "lng": 73.2088
    },
    "contactPhone": "+92-314-4979128",
    "consultationFee": 1000,
    "rating": 4.3,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Neurologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "BY",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-163",
    "name": "Dr. Fatima Noor",
    "specialty": "Pediatrician",
    "clinicName": "Noor Pediatrician Clinic",
    "coordinates": {
      "lat": 34.1307,
      "lng": 73.2042
    },
    "contactPhone": "+92-396-1450652",
    "consultationFee": 4800,
    "rating": 4.2,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Pediatrician serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "FN",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-164",
    "name": "Dr. Zafar Akram",
    "specialty": "Pediatrician",
    "clinicName": "Akram Pediatrician Clinic",
    "coordinates": {
      "lat": 34.147,
      "lng": 73.2075
    },
    "contactPhone": "+92-358-6451686",
    "consultationFee": 1300,
    "rating": 4,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Pediatrician serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "ZA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-165",
    "name": "Dr. Zafar Cheema",
    "specialty": "Gynecologist",
    "clinicName": "Cheema Gynecologist Clinic",
    "coordinates": {
      "lat": 34.1588,
      "lng": 73.2197
    },
    "contactPhone": "+92-328-3335170",
    "consultationFee": 2500,
    "rating": 4.7,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Gynecologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "ZC",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-166",
    "name": "Dr. Farhan Baloch",
    "specialty": "Gynecologist",
    "clinicName": "Baloch Gynecologist Clinic",
    "coordinates": {
      "lat": 34.1401,
      "lng": 73.2318
    },
    "contactPhone": "+92-382-3473247",
    "consultationFee": 4000,
    "rating": 4.6,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Gynecologist serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "FB",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-167",
    "name": "Dr. Yasmin Rahman",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Rahman Surgeon Clinic",
    "coordinates": {
      "lat": 34.1273,
      "lng": 73.2178
    },
    "contactPhone": "+92-320-1120047",
    "consultationFee": 2100,
    "rating": 4.1,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Orthopedic Surgeon serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "YR",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-168",
    "name": "Dr. Shahid Mustafa",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Mustafa Surgeon Clinic",
    "coordinates": {
      "lat": 34.1427,
      "lng": 73.1941
    },
    "contactPhone": "+92-357-1194824",
    "consultationFee": 1700,
    "rating": 5,
    "neighborhood": "Central Abbottabad",
    "city": "Abbottabad",
    "bio": "Experienced Orthopedic Surgeon serving the Abbottabad community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-169",
    "name": "Dr. Kashif Raza",
    "specialty": "General Physician",
    "clinicName": "Raza Physician Clinic",
    "coordinates": {
      "lat": 27.6966,
      "lng": 68.8687
    },
    "contactPhone": "+92-374-2790924",
    "consultationFee": 2400,
    "rating": 4.8,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced General Physician serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "KR",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-170",
    "name": "Dr. Samina Shah",
    "specialty": "General Physician",
    "clinicName": "Shah Physician Clinic",
    "coordinates": {
      "lat": 27.7206,
      "lng": 68.87
    },
    "contactPhone": "+92-302-1751580",
    "consultationFee": 1300,
    "rating": 4.8,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced General Physician serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "SS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-171",
    "name": "Dr. Naeem Gul",
    "specialty": "Cardiologist",
    "clinicName": "Gul Cardiologist Clinic",
    "coordinates": {
      "lat": 27.707,
      "lng": 68.8654
    },
    "contactPhone": "+92-307-5505717",
    "consultationFee": 1000,
    "rating": 4.7,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Cardiologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "NG",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-172",
    "name": "Dr. Imran Haqqani",
    "specialty": "Cardiologist",
    "clinicName": "Haqqani Cardiologist Clinic",
    "coordinates": {
      "lat": 27.7194,
      "lng": 68.8752
    },
    "contactPhone": "+92-397-8160814",
    "consultationFee": 4700,
    "rating": 4.7,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Cardiologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "IH",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-173",
    "name": "Dr. Naveed Chaudhry",
    "specialty": "Dermatologist",
    "clinicName": "Chaudhry Dermatologist Clinic",
    "coordinates": {
      "lat": 27.6825,
      "lng": 68.8392
    },
    "contactPhone": "+92-364-4861696",
    "consultationFee": 1700,
    "rating": 4.1,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Dermatologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "NC",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-174",
    "name": "Dr. Naeem Ijaz",
    "specialty": "Dermatologist",
    "clinicName": "Ijaz Dermatologist Clinic",
    "coordinates": {
      "lat": 27.6842,
      "lng": 68.8483
    },
    "contactPhone": "+92-338-8511592",
    "consultationFee": 1200,
    "rating": 4.3,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Dermatologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "NI",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-175",
    "name": "Dr. Sana Soomro",
    "specialty": "Neurologist",
    "clinicName": "Soomro Neurologist Clinic",
    "coordinates": {
      "lat": 27.729,
      "lng": 68.882
    },
    "contactPhone": "+92-311-3696718",
    "consultationFee": 2000,
    "rating": 4.7,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Neurologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "SS",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-176",
    "name": "Dr. Yasmin Ahmed",
    "specialty": "Neurologist",
    "clinicName": "Ahmed Neurologist Clinic",
    "coordinates": {
      "lat": 27.6809,
      "lng": 68.8336
    },
    "contactPhone": "+92-301-8727229",
    "consultationFee": 2300,
    "rating": 5,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Neurologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "YA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-177",
    "name": "Dr. Bushra Akhtar",
    "specialty": "Pediatrician",
    "clinicName": "Akhtar Pediatrician Clinic",
    "coordinates": {
      "lat": 27.7003,
      "lng": 68.8549
    },
    "contactPhone": "+92-307-2221443",
    "consultationFee": 4200,
    "rating": 4.1,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Pediatrician serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "BA",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-178",
    "name": "Dr. Samina Mengal",
    "specialty": "Pediatrician",
    "clinicName": "Mengal Pediatrician Clinic",
    "coordinates": {
      "lat": 27.6944,
      "lng": 68.8402
    },
    "contactPhone": "+92-312-1023340",
    "consultationFee": 2600,
    "rating": 4.3,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Pediatrician serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "SM",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-179",
    "name": "Dr. Samina Yousuf",
    "specialty": "Gynecologist",
    "clinicName": "Yousuf Gynecologist Clinic",
    "coordinates": {
      "lat": 27.6935,
      "lng": 68.8719
    },
    "contactPhone": "+92-332-8294173",
    "consultationFee": 4600,
    "rating": 4.8,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Gynecologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "SY",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-180",
    "name": "Dr. Yasmin Raza",
    "specialty": "Gynecologist",
    "clinicName": "Raza Gynecologist Clinic",
    "coordinates": {
      "lat": 27.681,
      "lng": 68.8617
    },
    "contactPhone": "+92-329-5507554",
    "consultationFee": 4800,
    "rating": 4.5,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Gynecologist serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "YR",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-181",
    "name": "Dr. Nasreen Butt",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Butt Surgeon Clinic",
    "coordinates": {
      "lat": 27.6815,
      "lng": 68.8723
    },
    "contactPhone": "+92-309-5757651",
    "consultationFee": 3500,
    "rating": 4.8,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Orthopedic Surgeon serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "NB",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-182",
    "name": "Dr. Nasreen Chaudhry",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Chaudhry Surgeon Clinic",
    "coordinates": {
      "lat": 27.7172,
      "lng": 68.8713
    },
    "contactPhone": "+92-367-9732652",
    "consultationFee": 2700,
    "rating": 4.4,
    "neighborhood": "Central Sukkur",
    "city": "Sukkur",
    "bio": "Experienced Orthopedic Surgeon serving the Sukkur community with state-of-the-art care and treatments.",
    "avatar": "NC",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-183",
    "name": "Dr. Waseem Jokhio",
    "specialty": "General Physician",
    "clinicName": "Jokhio Physician Clinic",
    "coordinates": {
      "lat": 28.4173,
      "lng": 70.2921
    },
    "contactPhone": "+92-388-1159539",
    "consultationFee": 4000,
    "rating": 4.3,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced General Physician serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "WJ",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-184",
    "name": "Dr. Nadia Akram",
    "specialty": "General Physician",
    "clinicName": "Akram Physician Clinic",
    "coordinates": {
      "lat": 28.405,
      "lng": 70.2953
    },
    "contactPhone": "+92-383-3470016",
    "consultationFee": 4700,
    "rating": 4.1,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced General Physician serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "NA",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-185",
    "name": "Dr. Hamid Noor",
    "specialty": "Cardiologist",
    "clinicName": "Noor Cardiologist Clinic",
    "coordinates": {
      "lat": 28.4312,
      "lng": 70.2747
    },
    "contactPhone": "+92-381-1236495",
    "consultationFee": 3500,
    "rating": 4.5,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Cardiologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "HN",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-186",
    "name": "Dr. Farhan Afridi",
    "specialty": "Cardiologist",
    "clinicName": "Afridi Cardiologist Clinic",
    "coordinates": {
      "lat": 28.402,
      "lng": 70.274
    },
    "contactPhone": "+92-376-3250472",
    "consultationFee": 1900,
    "rating": 4.3,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Cardiologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "FA",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-187",
    "name": "Dr. Kamran Yousuf",
    "specialty": "Dermatologist",
    "clinicName": "Yousuf Dermatologist Clinic",
    "coordinates": {
      "lat": 28.4187,
      "lng": 70.276
    },
    "contactPhone": "+92-359-7717644",
    "consultationFee": 3600,
    "rating": 4.9,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Dermatologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "KY",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-188",
    "name": "Dr. Aisha Sial",
    "specialty": "Dermatologist",
    "clinicName": "Sial Dermatologist Clinic",
    "coordinates": {
      "lat": 28.4403,
      "lng": 70.3136
    },
    "contactPhone": "+92-371-6298750",
    "consultationFee": 1500,
    "rating": 4.7,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Dermatologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "AS",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-189",
    "name": "Dr. Kamran Mustafa",
    "specialty": "Neurologist",
    "clinicName": "Mustafa Neurologist Clinic",
    "coordinates": {
      "lat": 28.4355,
      "lng": 70.2862
    },
    "contactPhone": "+92-306-6924984",
    "consultationFee": 4700,
    "rating": 4,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Neurologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "KM",
    "avatarColor": "#ec4899"
  },
  {
    "id": "dr-190",
    "name": "Dr. Zahid Qureshi",
    "specialty": "Neurologist",
    "clinicName": "Qureshi Neurologist Clinic",
    "coordinates": {
      "lat": 28.3984,
      "lng": 70.306
    },
    "contactPhone": "+92-307-3723670",
    "consultationFee": 1300,
    "rating": 4.5,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Neurologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "ZQ",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-191",
    "name": "Dr. Asad Naqvi",
    "specialty": "Pediatrician",
    "clinicName": "Naqvi Pediatrician Clinic",
    "coordinates": {
      "lat": 28.4253,
      "lng": 70.3037
    },
    "contactPhone": "+92-312-9522035",
    "consultationFee": 1200,
    "rating": 4.5,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Pediatrician serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "AN",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-192",
    "name": "Dr. Mehwish Nawaz",
    "specialty": "Pediatrician",
    "clinicName": "Nawaz Pediatrician Clinic",
    "coordinates": {
      "lat": 28.4304,
      "lng": 70.3022
    },
    "contactPhone": "+92-387-5745487",
    "consultationFee": 2300,
    "rating": 5,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Pediatrician serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "MN",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-193",
    "name": "Dr. Nadia Naqvi",
    "specialty": "Gynecologist",
    "clinicName": "Naqvi Gynecologist Clinic",
    "coordinates": {
      "lat": 28.3976,
      "lng": 70.2893
    },
    "contactPhone": "+92-329-6532968",
    "consultationFee": 3700,
    "rating": 4.4,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Gynecologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "NN",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-194",
    "name": "Dr. Pervez Qureshi",
    "specialty": "Gynecologist",
    "clinicName": "Qureshi Gynecologist Clinic",
    "coordinates": {
      "lat": 28.4276,
      "lng": 70.291
    },
    "contactPhone": "+92-352-3743482",
    "consultationFee": 2200,
    "rating": 4,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Gynecologist serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "PQ",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-195",
    "name": "Dr. Kashif Ahmed",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Ahmed Surgeon Clinic",
    "coordinates": {
      "lat": 28.4436,
      "lng": 70.3046
    },
    "contactPhone": "+92-373-8132469",
    "consultationFee": 2200,
    "rating": 4.1,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Orthopedic Surgeon serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "KA",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-196",
    "name": "Dr. Nadia Mengal",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Mengal Surgeon Clinic",
    "coordinates": {
      "lat": 28.3986,
      "lng": 70.2881
    },
    "contactPhone": "+92-317-9350647",
    "consultationFee": 3500,
    "rating": 4.5,
    "neighborhood": "Central Rahim Yar Khan",
    "city": "Rahim Yar Khan",
    "bio": "Experienced Orthopedic Surgeon serving the Rahim Yar Khan community with state-of-the-art care and treatments.",
    "avatar": "NM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-197",
    "name": "Dr. Hamid Akram",
    "specialty": "General Physician",
    "clinicName": "Akram Physician Clinic",
    "coordinates": {
      "lat": 29.3862,
      "lng": 71.6609
    },
    "contactPhone": "+92-303-2180052",
    "consultationFee": 1700,
    "rating": 4.2,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced General Physician serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "HA",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-198",
    "name": "Dr. Mehwish Soomro",
    "specialty": "General Physician",
    "clinicName": "Soomro Physician Clinic",
    "coordinates": {
      "lat": 29.4116,
      "lng": 71.6935
    },
    "contactPhone": "+92-323-9997783",
    "consultationFee": 1900,
    "rating": 4.3,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced General Physician serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "MS",
    "avatarColor": "#06b6d4"
  },
  {
    "id": "dr-199",
    "name": "Dr. Hina Gondal",
    "specialty": "Cardiologist",
    "clinicName": "Gondal Cardiologist Clinic",
    "coordinates": {
      "lat": 29.3802,
      "lng": 71.7031
    },
    "contactPhone": "+92-335-5955223",
    "consultationFee": 2400,
    "rating": 4.4,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Cardiologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "HG",
    "avatarColor": "#10b981"
  },
  {
    "id": "dr-200",
    "name": "Dr. Naeem Ali",
    "specialty": "Cardiologist",
    "clinicName": "Ali Cardiologist Clinic",
    "coordinates": {
      "lat": 29.3879,
      "lng": 71.6795
    },
    "contactPhone": "+92-300-1769184",
    "consultationFee": 2200,
    "rating": 4,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Cardiologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "NA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-201",
    "name": "Dr. Naeem Ali",
    "specialty": "Dermatologist",
    "clinicName": "Ali Dermatologist Clinic",
    "coordinates": {
      "lat": 29.4134,
      "lng": 71.6981
    },
    "contactPhone": "+92-344-6409696",
    "consultationFee": 4600,
    "rating": 4.1,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Dermatologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "NA",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-202",
    "name": "Dr. Liaquat Chaudhry",
    "specialty": "Dermatologist",
    "clinicName": "Chaudhry Dermatologist Clinic",
    "coordinates": {
      "lat": 29.3966,
      "lng": 71.6688
    },
    "contactPhone": "+92-308-1739148",
    "consultationFee": 1800,
    "rating": 4.2,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Dermatologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "LC",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-203",
    "name": "Dr. Shafiq Shah",
    "specialty": "Neurologist",
    "clinicName": "Shah Neurologist Clinic",
    "coordinates": {
      "lat": 29.3884,
      "lng": 71.7036
    },
    "contactPhone": "+92-328-8742103",
    "consultationFee": 3700,
    "rating": 4.8,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Neurologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "SS",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-204",
    "name": "Dr. Pervez Ijaz",
    "specialty": "Neurologist",
    "clinicName": "Ijaz Neurologist Clinic",
    "coordinates": {
      "lat": 29.3895,
      "lng": 71.6894
    },
    "contactPhone": "+92-345-2840080",
    "consultationFee": 1000,
    "rating": 4.7,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Neurologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "PI",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-205",
    "name": "Dr. Huma Mustafa",
    "specialty": "Pediatrician",
    "clinicName": "Mustafa Pediatrician Clinic",
    "coordinates": {
      "lat": 29.3992,
      "lng": 71.6751
    },
    "contactPhone": "+92-374-1007984",
    "consultationFee": 2800,
    "rating": 4.5,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Pediatrician serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "HM",
    "avatarColor": "#3b82f6"
  },
  {
    "id": "dr-206",
    "name": "Dr. Imran Rind",
    "specialty": "Pediatrician",
    "clinicName": "Rind Pediatrician Clinic",
    "coordinates": {
      "lat": 29.3981,
      "lng": 71.6629
    },
    "contactPhone": "+92-304-3483075",
    "consultationFee": 4700,
    "rating": 4.7,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Pediatrician serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "IR",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-207",
    "name": "Dr. Rukhsana Naqvi",
    "specialty": "Gynecologist",
    "clinicName": "Naqvi Gynecologist Clinic",
    "coordinates": {
      "lat": 29.4143,
      "lng": 71.6809
    },
    "contactPhone": "+92-321-6855563",
    "consultationFee": 1000,
    "rating": 4.8,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Gynecologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "RN",
    "avatarColor": "#ef4444"
  },
  {
    "id": "dr-208",
    "name": "Dr. Hina Khalid",
    "specialty": "Gynecologist",
    "clinicName": "Khalid Gynecologist Clinic",
    "coordinates": {
      "lat": 29.3846,
      "lng": 71.6817
    },
    "contactPhone": "+92-353-8436076",
    "consultationFee": 2500,
    "rating": 4.3,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Gynecologist serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "HK",
    "avatarColor": "#f59e0b"
  },
  {
    "id": "dr-209",
    "name": "Dr. Waseem Tarrar",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Tarrar Surgeon Clinic",
    "coordinates": {
      "lat": 29.4122,
      "lng": 71.6759
    },
    "contactPhone": "+92-363-4230971",
    "consultationFee": 4500,
    "rating": 4.5,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Orthopedic Surgeon serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "WT",
    "avatarColor": "#8b5cf6"
  },
  {
    "id": "dr-210",
    "name": "Dr. Ghulam Memon",
    "specialty": "Orthopedic Surgeon",
    "clinicName": "Memon Surgeon Clinic",
    "coordinates": {
      "lat": 29.3782,
      "lng": 71.6707
    },
    "contactPhone": "+92-335-9666911",
    "consultationFee": 1800,
    "rating": 4.7,
    "neighborhood": "Central Bahawalpur",
    "city": "Bahawalpur",
    "bio": "Experienced Orthopedic Surgeon serving the Bahawalpur community with state-of-the-art care and treatments.",
    "avatar": "GM",
    "avatarColor": "#ec4899"
  }
];
