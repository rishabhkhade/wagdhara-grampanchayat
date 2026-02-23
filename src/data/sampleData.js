// sampleData.js
// Dummy data for the Gram Panchayat website

import water_project from "../assets/water_work.jpg";
import school_project from "../assets/project_school.jpg";
import sarpanch from "../assets/member-sarpanch.jpg";
import upa_sarpanch from "../assets/member-upa.jpg";
import bhavan from "../assets/gallery-gp-office.jpg";
import anganwadi from "../assets/gallery-anganwadi.jpg";
import school from "../assets/project_school.jpg";
import programs from "../assets/gallery-event.jpg";
import logo from "../assets/icon.png";

export const aboutInfo = {
  name: "ग्रामपंचायत वागधरा",
  established: "१९९५",
  area: "१५०० हेक्टर",
  population: 12000,
  males: 6100,
  females: 5900,
};

export const aboutStats = [
  { id: 1, label: "एकूण प्रकल्प", value: "१२३+", icon: "🏗️" },
  { id: 2, label: "घटक संख्या", value: "८", icon: "👥" },
  { id: 3, label: "लोकसंख्या", value: "१३,४५०", icon: "📊" },
  { id: 4, label: "पुरुष", value: "७,०००", icon: "♂️" },
  { id: 5, label: "स्त्री", value: "६,४५०", icon: "♀️" },
  { id: 6, label: "क्षेत्रफळ", value: "१५०० हेक्टर", icon: "🗺️" },
];

export const contactInfo = {
  emergency: "+91 12345 67890",
  email: "info@wagdhara.gov.in",
  address: "वागधरा, महाराष्ट्र, भारत",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31593.123456789!2d76.1234567!3d18.1234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0000000000000000!2sवागधरा!5e0!3m2!1sen!2sin!4v0000000000000", // replace with actual embed link
};

export const projects = [
  {
    id: 1,
    title: "पाणी पुरवठा प्रकल्प",
    description: "ग्रामीण भागात स्वच्छ पाणी पुरवठा हेतु",
    image: water_project,
    status: "Active",
  },
  {
    id: 2,
    title: "शाळा बांधकाम",
    description: "स्थानिक प्राथमिक शाळेचे उन्नयन",
    image: school_project,
    status: "Completed",
  },
];

export const committeeMembers = [
  {
    id: 1,
    name: "श्री. राम नाईक",
    designation: "सभापती",
    photo: sarpanch,
    featured: true,
  },
  {
    id: 2,
    name: "श्रीमती. सीता पाटील",
    designation: "उपसभापती",
    photo: upa_sarpanch,
  },
];

export const galleryImages = [
  { id: 1, src: bhavan, alt: "ग्रामपंचायत भवन" },
  { id: 2, src: anganwadi, alt: "अंगणवाडी" },
  { id: 3, src: school, alt: "शाळा" },
  { id: 4, src: programs, alt: "कार्यक्रम" },
];

export const logoUrl = logo;
