import React, { useState, useEffect } from "react";
import "./App.css";

// ---------- SAMPLE DATA ----------
// Replace these with your real MCQs for each week
const WEEKS_DATA = {
  0: [
    {
      id: "0-1",
      question: "Why does excess of carbon dioxide in the atmosphere cause climate change?",
      options: [
        "It cools down our planet",
        "It blocks out UV rays",
        "It traps heat and warms up our planet",
        "It lets sunlight escape"
      ],
      answerIndex: 2
    },
    {
      id: "0-2",
      question: "Which of these transportation options produces less greenhouse gas than the others?",
      options: [
        "Walking",
        "Riding a bus",
        "Riding a car",
        "Taking a train"
      ],
      answerIndex: 0
    },
    {
      id: "0-3",
      question: "What is the total amount of carbon emissions produced by a person called?",
      options: [
        "Carbon cycle",
        "Carbon handprint",
        "Carbon footprint",
        "Carbon summary"
      ],
      answerIndex: 2
    },
    {
      id: "0-4",
      question: "Which of these activities helps to decrease the production of greenhouse gases?",
      options: [
        "Turning off lights when leaving a room",
        "Leaving the video game system on when you are done playing",
        "Leaving chargers and non-essential appliances plugged in when not in use",
        "None of these"
      ],
      answerIndex: 0
    },
    {
      id: "0-5",
      question: "Which of these foods requires the least amount of energy to produce?",
      options: [
        "Meat",
        "Bread",
        "Fresh vegetables",
        "Cereal"
      ],
      answerIndex: 2
    },
    {
      id: "0-6",
      question: "All students’ lunches, whether brought from home or purchased at the school cafeteria, have a carbon footprint.",
      options: ["True", "False"],
      answerIndex: 0
    },
    {
      id: "0-7",
      question: "What is the term for a unique symbol that is part of a brand?",
      options: ["Brand name", "Brand mark", "Logo", "Patent"],
      answerIndex: 2
    },
    {
      id: "0-8",
      question: "In which stage of the product life cycle does a company reduce sales promotion to capitalize on heavy customer demand?",
      options: ["Introduction", "Growth", "Maturity", "Decline"],
      answerIndex: 1
    },
    {
      id: "0-9",
      question: "Which of the following options identifies the channels of distribution?",
      options: ["Retailers and wholesale", "Online and offline", "Retailers and distributors", "Direct or indirect"],
      answerIndex: 3
    },
    {
      id: "0-10",
      question: "Which function of the marketing channels involves the transportation and storage of goods?",
      options: ["Physical distribution", "Matching", "Contact", "None of these"],
      answerIndex: 0
    }
  ],
    1: [
    {
      id: "1-1",
      question: "Productivity is defined as the ratio of:",
      options: ["Output to input", "Input to output", "Cost to revenue", "Revenue to cost"],
      answerIndex: 0
    },
    {
      id: "1-2",
      question: 'What is a key concept in "Cradle-to-Cradle" design?',
      options: [
        "Using non-recyclable materials",
        "Creating fully reusable or biodegradable products",
        "Reducing workforce size",
        "Outsourcing production"
      ],
      answerIndex: 1
    },
    {
      id: "1-3",
      question: "Why is quality important in productivity?",
      options: [
        "It improves customer satisfaction",
        "It increases production costs",
        "It slows down operations",
        "It reduces employee morale"
      ],
      answerIndex: 0
    },
    {
      id: "1-4",
      question: "Is a group level an application of productivity measure?",
      options: ["True", "False"],
      answerIndex: 0
    },
    {
      id: "1-5",
      question: "___________ measures what the system sets out to accomplish related to what was actually supposed to be accomplished.",
      options: ["Effectiveness", "Quality", "Innovation", "Efficiency"],
      answerIndex: 0
    },
    {
      id: "1-6",
      question: "______________ defines the value your product brings.",
      options: ["Economic sustainability", "Social sustainability", "Both of these", "None of these"],
      answerIndex: 0
    },
    {
      id: "1-7",
      question: "Efficiency is best defined as:",
      options: ["Doing the right things", "Doing things right", "Maximizing effectiveness", "Increasing errors"],
      answerIndex: 1
    },
    {
      id: "1-8",
      question: "__________ is the ability of an organization to produce maximum output with minimum input.",
      options: ["Sustainability", "Productivity", "Both of these", "None of these"],
      answerIndex: 1
    },
    {
      id: "1-9",
      question: 'The term "QWL" stands for:',
      options: ["Quality and Work Load", "Quick Work Leadership", "Quality of Work Life", "Quantity of Workforce Learning"],
      answerIndex: 2
    },
    {
      id: "1-10",
      question: "Which of the following factors can significantly impact global productivity improvement?",
      options: [
        "Better education leading to improved skills",
        "Technological advancements",
        "Foreign direct investments like Japan's investment in the Delhi Metro",
        "All of these"
      ],
      answerIndex: 3
    }
  ],
  2: [
    {
      id: "2-1",
      question: "The Global Warming Potential (GWP) of methane (CH4) is lower than that of carbon dioxide (CO2).",
      options: ["True", "False"],
      answerIndex: 1
    },
    {
      id: "2-2",
      question: "___________ is also known as 'industrial ecology'.",
      options: ["Manufacturing ecology", "Carbon footprint", "Sustainability", "None of these"],
      answerIndex: 0
    },
    {
      id: "2-3",
      question: "What is a carbon credit?",
      options: [
        "A permit allowing a company to emit a specific amount of carbon dioxide",
        "A penalty for exceeding carbon emission limits",
        "A government subsidy for reducing carbon emissions",
        "A certificate for using renewable energy sources"
      ],
      answerIndex: 0
    },
    {
      id: "2-4",
      question: "Carbon sequestration refers to:",
      options: ["Capturing and storing carbon dioxide", "Emitting carbon into the atmosphere", "Trading carbon credits", "Increasing industrial emissions"],
      answerIndex: 0
    },
    {
      id: "2-5",
      question: "What does a carbon footprint measure?",
      options: ["Land area occupied by industries", "Amount of greenhouse gas released into atmosphere", "The number of trees cut down per year", "Water usage in manufacturing"],
      answerIndex: 1
    },
    {
      id: "2-6",
      question: "What is energy efficiency?",
      options: [
        "The ratio of useful heat and/or electricity output to the heat content of fuel consumed",
        "The amount of fossil fuel used in an industrial process",
        "The cost of energy used in production",
        "The total carbon emissions of a plant"
      ],
      answerIndex: 0
    },
    {
      id: "2-7",
      question: "What do carbon footprint calculations closely conform to?",
      options: [
        "United Nations Sustainable Development Goals",
        "EPA GHG mandatory reporting requirements",
        "International Renewable Energy Agency (IRENA) guidelines",
        "Kyoto Protocol Emission Regulations"
      ],
      answerIndex: 1
    },
    {
      id: "2-8",
      question: "What gases are included in CO2-equivalent (CO2e) measurements?",
      options: ["Only CO2", "CO2, CH4, and N2O", "CO2 and O3", "CO2 and SO2"],
      answerIndex: 1
    },
    {
      id: "2-9",
      question: 'What does the term "carbon footprint" more closely refer to?',
      options: [
        "The total weight of carbon in a region",
        "The total climate change impact of all greenhouse gases caused by an item or activity",
        "The amount of carbon stored in fossil fuels",
        "The measurement of carbon per person in an area"
      ],
      answerIndex: 1
    },
    {
      id: "2-10",
      question: "Why do we need industrial ecology?",
      options: [
        "Only to increase industrial profits",
        "To reduce industrial production",
        "To achieve sustainable environmental performance",
        "Only to improve worker productivity"
      ],
      answerIndex: 2
    }
  ],
    3: [
    {
      id: "3-1",
      question: "Which of the following manufacturing techniques was emphasized in the ULSAC project?",
      options: ["Conventional casting techniques", "Green manufacturing techniques", "Wooden frame construction", "Plastic molding"],
      answerIndex: 1
    },
    {
      id: "3-2",
      question: "What is the full form of ULSAB-AVC?",
      options: [
        "Ultra Light Steel Auto Body - Advanced Vehicle Concept",
        "Ultra Low Strength Alloy Body - Advanced Vehicle Chassis",
        "Ultra Light Safety Auto Build - Advanced Vehicle Construction",
        "Ultra Linear Steel Auto Body - Advanced Vehicle Composition"
      ],
      answerIndex: 0
    },
    {
      id: "3-3",
      question: "What was the target fuel efficiency of PNGV’s final stage?",
      options: ["50 miles per gallon", "60 miles per gallon", "80 miles per gallon", "100 miles per gallon"],
      answerIndex: 2
    },
    {
      id: "3-4",
      question: "What was the main focus of FCVT?",
      options: ["Developing plug-in hybrid cars", "Increasing CO₂ emissions", "Eliminating battery technology", "Promoting petroleum-based fuel"],
      answerIndex: 0
    },
    {
      id: "3-5",
      question: "According to the popular definition, green manufacturing majorly aims to:",
      options: ["Increase production output", "Prevent pollution and save energy", "Use fossil fuels efficiently", "Improve employee wages"],
      answerIndex: 1
    },
    {
      id: "3-6",
      question: "Which of the following is a material used in green plastics?",
      options: ["Bio-degradable materials", "Synthetic rubber", "Plastic composites", "Fiberglass"],
      answerIndex: 0
    },
    {
      id: "3-7",
      question: "How much CO₂ is emitted from locally sourced bottled water?",
      options: ["50g", "100g", "110g", "150g"],
      answerIndex: 2
    },
    {
      id: "3-8",
      question: "The carbon footprint of manufacturing a new car is __________ compared to the carbon footprint of driving that car over its lifetime.",
      options: ["very small", "roughly equivalent", "very large", "None of these"],
      answerIndex: 1
    },
    {
      id: "3-9",
      question: "Who is more closely associated with the 'Car Efficiency Revolution'?",
      options: ["Henry Ford", "A.B. Lovins", "Elon Musk", "Ratan Tata"],
      answerIndex: 1
    },
    {
      id: "3-10",
      question: "What are the two most energy-consuming activities in the USA?",
      options: ["Coal mining and agriculture", "Road transportation and building HVAC", "Aviation and shipping", "Factory production and construction"],
      answerIndex: 1
    }
  ],
  4: [
    {
      id: "4-1",
      question: "PLM mainly aim to eliminate _______________ across all aspects of a product's life.",
      options: ["costs", "waste and inefficiencies", "design flaws", "manufacturing errors"],
      answerIndex: 1
    },
    {
      id: "4-2",
      question: "What is the formula for organizational productivity?",
      options: ["P = O + I", "P = I/O", "P = O/I", "P = O × I"],
      answerIndex: 2
    },
    {
      id: "4-3",
      question: "How does PLM improve organizational efficiency?",
      options: ["By reducing workforce size", "By focusing on a single functional area", "By using IT and organizational practices/processes", "By eliminating physical assets"],
      answerIndex: 2
    },
    {
      id: "4-4",
      question: "What is the primary focus of Green Manufacturing in this Week?",
      options: ["Textile Industry", "Automobiles", "Electronics", "Pharmaceuticals"],
      answerIndex: 1
    },
    {
      id: "4-5",
      question: "The fundamental premises of PLM emphasize reducing reliance on computing technology.",
      options: ["True", "False"],
      answerIndex: 1
    },
    {
      id: "4-6",
      question: "__________ process is a deterministic way of linking inputs to outputs.",
      options: ["Six sigma", "PLM Myth", "Systems view", "None of these"],
      answerIndex: 2
    },
    {
      id: "4-7",
      question: "PLM helps improve a company’s:",
      options: ["Electricity Bill", "Employee dress code", "Efficiency", "Office size"],
      answerIndex: 2
    },
    {
      id: "4-8",
      question: "What does 'myth' in PLM refers to?",
      options: ["Product Innovation", "Cost Reduction", "Lean Manufacturing", "Green Design"],
      answerIndex: 1
    },
    {
      id: "4-9",
      question: "Which of the following is NOT one of the fundamental premises of PLM?",
      options: ["Information as a substitute for time, energy, and material", "Virtualization of physical objects through simulation", "Emphasis on manual record-keeping in industries", "Distinction between processes and practices"],
      answerIndex: 2
    },
    {
      id: "4-10",
      question: "What does the rapid growth trajectory of computing technology NOT include?",
      options: ["Increase in computation power", "Reduction in connectivity", "Increase in storage capacity", "Enhanced connectivity"],
      answerIndex: 1
    }
  ],
  5: [
    {
      id: "5-1",
      question: "What are the three core sub-chains of the supply chain?",
      options: ["Manufacturing, Retail, Distribution", "Procurement, Production, Distribution", "Supplier, Manufacturer, Consumer", "Transport, Storage, Sales"],
      answerIndex: 1
    },
    {
      id: "5-2",
      question: "What is the most significant cause of the greenhouse gas effect?",
      options: ["Water vapor", "Carbon dioxide and methane", "Nitrogen", "Hydrogen"],
      answerIndex: 1
    },
    {
      id: "5-3",
      question: "What are the two types of carbon emissions discussed in Green SCM?",
      options: ["Embodied and Operational Carbon", "Direct and Indirect Carbon", "Fixed and Variable Carbon", "Primary and Secondary Carbon"],
      answerIndex: 0
    },
    {
      id: "5-4",
      question: "_____________ is a strategy focusing on returning products for reuse or disposal.",
      options: ["Forward Logistics", "Green Logistics", "Reverse Logistics", "Lean Logistics"],
      answerIndex: 2
    },
    {
      id: "5-5",
      question: "Which phase of PLM deals with supplier coordination?",
      options: ["Product Design", "Supplier Management", "Manufacturing Process", "Change Management"],
      answerIndex: 1
    },
    {
      id: "5-6",
      question: "Which of the following is NOT a source of energy?",
      options: ["Renewable energy", "Non-renewable energy", "Inexhaustible energy", "Indestructible energy"],
      answerIndex: 3
    },
    {
      id: "5-7",
      question: "What is biomass?",
      options: ["The total quantity of non-living materials in an area", "The total weight of organisms in a given area", "The amount of carbon dioxide in the air", "The energy produced by burning fossil fuels"],
      answerIndex: 1
    },
    {
      id: "5-8",
      question: "When wood from trees are burned, __________ and __________ energy are released.",
      options: ["electrical, chemical", "heat, light", "nuclear, mechanical", "sound, kinetic"],
      answerIndex: 1
    },
    {
      id: "5-9",
      question: "Which of the following is NOT a fossil fuel?",
      options: ["Crude oil", "Natural gas", "Wood", "Coal"],
      answerIndex: 2
    },
    {
      id: "5-10",
      question: "Burning wood releases CO₂ and other:",
      options: ["Liquids", "Solids", "Gases", "Metal"],
      answerIndex: 2
    }
  ],
  6: [
    {
      id: "6-1",
      question: "The concept of 'level-by-level allocation' helps in better tracking of carbon emissions.",
      options: ["True", "False"],
      answerIndex: 0
    },
    {
      id: "6-2",
      question: "Which of the following is a part of the order decomposition process?",
      options: ["Product differentiation (PI)", "Equipment identification (EI)", "Process integration (PAI)", "All of these"],
      answerIndex: 3
    },
    {
      id: "6-3",
      question: "The 'Energy Analysis TBS' refers to:",
      options: ["Total Business Savings", "Technical Building Services", "Thermal Boiler System", "Target-Based Sustainability"],
      answerIndex: 1
    },
    {
      id: "6-4",
      question: "Majorly, ____________ is/are analyzed under the 'Energy Analysis Position'.",
      options: ["integrated process input variables", "total flow of production", "worker efficiency", "equipment maintenance"],
      answerIndex: 0
    },
    {
      id: "6-5",
      question: "Which factor contributes to the total product carbon footprint?",
      options: ["Indirect carbon emissions", "Direct carbon emissions", "Both of these", "None of these"],
      answerIndex: 2
    },
    {
      id: "6-6",
      question: "Which of the following is NOT a stage in the PLM (Product Lifecycle Management) process?",
      options: ["Design", "Transportation", "Waste Incineration", "Manufacturing"],
      answerIndex: 2
    },
    {
      id: "6-7",
      question: "Facility design in manufacturing mainly involves:",
      options: ["Selecting warehouse locations", "Managing energy flow and HVAC control", "Deciding product branding", "Choosing customer outreach strategies"],
      answerIndex: 1
    },
    {
      id: "6-8",
      question: "Which facility is responsible for creating finished goods?",
      options: ["Supply centers", "Production facility", "Recycling facility", "Distribution facility"],
      answerIndex: 1
    },
    {
      id: "6-9",
      question: "Which facility is primarily responsible for handling product waste?",
      options: ["Sales organization", "Supply centers", "Recycling facility", "Production facility"],
      answerIndex: 2
    },
    {
      id: "6-10",
      question: "Indirect production carbon emissions include emissions from transportation.",
      options: ["True", "False"],
      answerIndex: 0
    }
  ],
  7: [
    {
      id: "7-1",
      question: "Microsoft Sustainability Cloud is used for:",
      options: ["Tracking employee performance", "Managing carbon emissions and sustainability reporting", "Managing payroll", "Enhancing cybersecurity"],
      answerIndex: 1
    },
    {
      id: "7-2",
      question: "_____________ is the software in Carbon Accounting, predominantly addressing climate risk analysis.",
      options: ["Microsoft Excel", "IBM Environmental Intelligence Suite", "SAP HANA", "QuickBooks"],
      answerIndex: 1
    },
    {
      id: "7-3",
      question: "Which of the following companies primarily provide a tool focused on net-zero cloud capabilities?",
      options: ["Google", "IBM", "Salesforce", "Apple"],
      answerIndex: 2
    },
    {
      id: "7-4",
      question: "Sphera software focuses on:",
      options: ["AI-based automation", "Carbon and sustainability management", "Digital marketing", "Inventory control"],
      answerIndex: 1
    },
    {
      id: "7-5",
      question: "What is the purpose of Scope 1 and Scope 2 emissions reporting?",
      options: ["To track revenue", "To measure and report direct and indirect emissions", "To improve cybersecurity", "To analyze competitor performance"],
      answerIndex: 1
    },
    {
      id: "7-6",
      question: "SimaPro is a software tool used for financial accounting.",
      options: ["True", "False"],
      answerIndex: 1
    },
    {
      id: "7-7",
      question: "CA Software Solutions provide customized assistance by:",
      options: ["Avoiding industry-specific recommendations", "Offering tailored guidance and immediate assistance", "Using a one-size-fits-all approach", "Limiting automation features"],
      answerIndex: 1
    },
    {
      id: "7-8",
      question: "Which of the following are key characteristics of CA Software Solutions?",
      options: ["Unified Auditing", "Sustainable Market Experience", "Industrial Collaboration", "All of these"],
      answerIndex: 3
    },
    {
      id: "7-9",
      question: "______________ is the emphasis of EcoStruxure Resource Advisor.",
      options: ["Financial auditing", "Energy and resource management", "Employee tracking", "Marketing strategies"],
      answerIndex: 1
    },
    {
      id: "7-10",
      question: "What role does Industrial Collaboration play in CA Software Solutions?",
      options: ["Checking the network of industry partnership providers", "Eliminating external partnerships", "Avoiding collaboration with industries", "Ignoring sustainability practices"],
      answerIndex: 0
    }
  ],
  8: [
    {
      id: "8-1",
      question: "The carbon footprint of a manufacturing facility includes only direct emissions.",
      options: ["True", "False"],
      answerIndex: 1
    },
    {
      id: "8-2",
      question: "Which of the following is considered No-load power of the drive system (Pn)?",
      options: ["Tool exchange system", "Spindle rotating", "Display system", "Hydraulic system"],
      answerIndex: 1
    },
    {
      id: "8-3",
      question: "Which component is part of the Machining Auxiliary Power System?",
      options: ["Frequency converter", "Work table", "Feed drive system", "Display system"],
      answerIndex: 1
    },
    {
      id: "8-4",
      question: "_____________ is a major Carbon Emission source in Forging.",
      options: ["Raw material consumption", "Auxiliary Material Consumption", "Both of these", "None of these"],
      answerIndex: 0
    },
    {
      id: "8-5",
      question: "Sustainable design focuses on:",
      options: ["Increasing waste generation", "Reducing carbon emissions", "Enhancing material consumption", "Maximizing energy inefficiency"],
      answerIndex: 1
    },
    {
      id: "8-6",
      question: "What does the Product Layer represent in the carbon accounting model?",
      options: ["Multiple process flows", "Multiple assembly flows", "Both of these", "None of these"],
      answerIndex: 2
    },
    {
      id: "8-7",
      question: "_________________ brings-in cutting machines and machining processes.",
      options: ["Equipment Layer", "Part Layer", "Product Layer", "Facility Layer"],
      answerIndex: 0
    },
    {
      id: "8-8",
      question: "The advantage of theoretical calculations for energy consumption is:",
      options: ["More accurate results", "Easier to implement and static calculations", "Higher accuracy in workload prediction", "Requires extensive experimentation"],
      answerIndex: 1
    },
    {
      id: "8-9",
      question: "______________ is the total or largest duration.",
      options: ["Standby period", "Cutting period", "No-load period", "All of these are equal"],
      answerIndex: 1
    },
    {
      id: "8-10",
      question: "What are the primary components of the Equipment Layer in a carbon accounting model?",
      options: ["Product flow and logistics", "Equipment, workpieces, operators, energy, and resources", "Packaging and waste management", "Marketing and sales strategies"],
      answerIndex: 1
    }
  ],
  9: [
  {
    id: "9-1",
    question: "What is the primary database system mentioned in the lecture for Carbon Accounting applications?",
    options: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB"],
    answerIndex: 1
  },
  {
    id: "9-2",
    question: "Which programming language is discussed in conjunction with MariaDB for Carbon Accounting applications?",
    options: ["Java", "C++", "Python", "JavaScript"],
    answerIndex: 2
  },
  {
    id: "9-3",
    question: "What does DSS stand for in the context of historical emissions?",
    options: ["Data Synchronization System", "Decision Support System", "Digital Sustainability Strategy", "Distributed Storage System"],
    answerIndex: 1
  },
  {
    id: "9-4",
    question: "Why is historical emissions data important in Carbon Accounting?",
    options: ["To track and analyze past carbon footprints", "To predict stock market trends", "To manage payroll records", "To increase product prices"],
    answerIndex: 0
  },
  {
    id: "9-5",
    question: "What is the main benefit of using MariaDB in Carbon Accounting systems?",
    options: ["High licensing cost", "Limited scalability", "Open-source and flexible integration", "Incompatibility with cloud platforms"],
    answerIndex: 2
  },
  {
    id: "9-6",
    question: "Which aspect of UI development is most critical for Carbon Accounting tools?",
    options: ["Aesthetic appeal", "Usability and data visualization", "Complex navigation", "Lack of accessibility features"],
    answerIndex: 1
  },
  {
    id: "9-7",
    question: "What major role does a Decision Support System (DSS) play in Carbon Accounting?",
    options: ["Enhances real-time emissions tracking", "Manages company employee records", "Increases power consumption", "Reduces user accessibility"],
    answerIndex: 0
  },
  {
    id: "9-8",
    question: "What is the primary contribution of Python to Carbon Accounting systems?",
    options: ["Used for backend database storage only", "Helps in data analysis and automation", "Increases manual workload", "Reduces software compatibility"],
    answerIndex: 1
  },
  {
    id: "9-9",
    question: "What type of data is primarily stored and analyzed in Carbon Accounting?",
    options: ["Customer feedback", "Employee salaries", "Historical emissions data", "Product sales data"],
    answerIndex: 2
  },
  {
    id: "9-10",
    question: "Which component is vital for visual representation in Carbon Accounting applications?",
    options: ["UI Development", "Backend Database", "Network Security", "Data Encryption"],
    answerIndex: 0
  }
],

10: [
  {
    id: "10-1",
    question: "The term 'primary key' basically refers to:",
    options: ["A special character used in coding", "A unique identifier for a record", "A foreign entity reference", "A method for sorting data"],
    answerIndex: 1
  },
  {
    id: "10-2",
    question: "DBMS improves data integrity and safety by:",
    options: ["Allowing direct editing of raw files", "Restricting unauthorized access", "Storing data in multiple formats", "Keeping duplicate copies of files"],
    answerIndex: 1
  },
  {
    id: "10-3",
    question: "File-based systems lack:",
    options: ["Centralized Management", "File Size Limitations", "Operating System Compatibility", "Graphics Processing"],
    answerIndex: 0
  },
  {
    id: "10-4",
    question: "Which of the following is an example of a DBMS?",
    options: ["Microsoft Word", "Google Chrome", "MySQL", "Adobe Photoshop"],
    answerIndex: 2
  },
  {
    id: "10-5",
    question: "What is the major purpose of a DBMS?",
    options: ["To store and manage large amounts of structured data", "To create websites", "To design software interfaces", "To format documents"],
    answerIndex: 0
  },
  {
    id: "10-6",
    question: "Which diagram is commonly used to represent database structures?",
    options: ["Flowchart", "ER Diagram", "Pie Chart", "Bar Graph"],
    answerIndex: 1
  },
  {
    id: "10-7",
    question: "Which of the following is a type of data model?",
    options: ["Cloud Model", "Spreadsheet Model", "Relational Model", "Document Model"],
    answerIndex: 2
  },
  {
    id: "10-8",
    question: "One of the main key advantages of DBMS over traditional file systems is:",
    options: ["Manual Data Entry", "Automated Data Recovery", "No Need for Query Languages", "Fixed Data Structure"],
    answerIndex: 1
  },
  {
    id: "10-9",
    question: "A well-designed database should:",
    options: ["Store duplicate data frequently", "Minimize redundancy", "Use multiple file formats randomly", "Ignore consistency constraints"],
    answerIndex: 1
  },
  {
    id: "10-10",
    question: "In an ER diagram, rectangles represent:",
    options: ["Entities", "Attributes", "Relationships", "Primary Keys"],
    answerIndex: 0
  }
],

11:[
  {
    id: "11-1",
    question: "What is an ER diagram used for?",
    options: ["Representing the relational model", "Structuring query languages", "Representing entities and relationships", "Normalizing data"],
    answerIndex: 2
  },
  {
    id: "11-2",
    question: "What command is used to remove all records from a table but keep its structure?",
    options: ["DELETE", "DROP", "TRUNCATE", "ALTER"],
    answerIndex: 2
  },
  {
    id: "11-3",
    question: "Which constraint ensures that a column value must meet a specified condition?",
    options: ["DEFAULT", "CHECK", "UNIQUE", "INDEX"],
    answerIndex: 1
  },
  {
    id: "11-4",
    question: "What is the main goal of database normalization?",
    options: ["Increase redundancy", "Reduce data redundancy and improve integrity", "Increase data retrieval speed", "Minimize the use of foreign keys"],
    answerIndex: 1
  },
  {
    id: "11-5",
    question: "Which integrity constraint ensures that the primary key value is unique and not NULL?",
    options: ["Foreign Key Constraint", "NOT NULL Constraint", "UNIQUE Constraint", "Primary Key Constraint"],
    answerIndex: 3
  },
  {
    id: "11-6",
    question: "What does a foreign key constraint ensure?",
    options: ["Each row in a table is unique", "A column does not contain NULL values", "Values in a column reference values in another table", "Data is automatically indexed"],
    answerIndex: 2
  },
  {
    id: "11-7",
    question: "Which symbol represents a relationship in an ER diagram?",
    options: ["Oval", "Rectangle", "Diamond", "Triangle"],
    answerIndex: 2
  },
  {
    id: "11-8",
    question: "What is the next step after creating an ER diagram?",
    options: ["Writing SQL queries", "Converting it into a relational schema", "Normalizing tables", "Creating indexes"],
    answerIndex: 1
  },
  {
    id: "11-9",
    question: "What does the relational model primarily use to represent data?",
    options: ["Trees", "Graphs", "Tables", "Arrays"],
    answerIndex: 2
  },
  {
    id: "11-10",
    question: "In a relational database, what uniquely identifies each row in a table?",
    options: ["Foreign key", "Primary key", "Index", "Attribute"],
    answerIndex: 1
  }
],

12: [
  {
    id: "12-1",
    question: "Which programming language is described as a general-purpose, interpreted language in the lecture notes?",
    options: ["C++", "Java", "Python", "Ruby"],
    answerIndex: 2
  },
  {
    id: "12-2",
    question: "What library is mentioned for creating comprehensive visualizations?",
    options: ["Pandas", "Flask", "Matplotlib", "NumPy"],
    answerIndex: 2
  },
  {
    id: "12-3",
    question: "Which greenhouse gas is NOT directly reported in the historical emissions dataset but converted to CO2-equivalent emissions?",
    options: ["CH4", "N2O", "F-gases", "Non-CO2 gases"],
    answerIndex: 3
  },
  {
    id: "12-4",
    question: "What tool is used to access MariaDB datasets using Python language?",
    options: ["Flask", "PYP", "Visual Studio Code", "Pandas"],
    answerIndex: 0
  },
  {
    id: "12-5",
    question: "What is the reporting range for emissions in the Climate Watch historical dataset?",
    options: ["1990–2021", "1980–2020", "2000–2022", "1950–2010"],
    answerIndex: 0
  },
  {
    id: "12-6",
    question: "What database design feature is central to carbon accounting user interfaces?",
    options: ["Schema", "DBMS", "Normalization", "All of these"],
    answerIndex: 3
  },
  {
    id: "12-7",
    question: "Which package is used for data analysis and manipulation?",
    options: ["Flask", "Pandas", "matplotlib", "MariaDB"],
    answerIndex: 1
  },
  {
    id: "12-8",
    question: "What type of data does the Climate Watch historical emissions dataset contain?",
    options: ["Only CO2 data", "Data from a single sector", "Various sectors like Energy, Agriculture, and Waste", "Only energy sector data"],
    answerIndex: 2
  },
  {
    id: "12-9",
    question: "What type of application framework is Flask categorized as?",
    options: ["Heavyweight", "Lightweight", "Comprehensive", "Rigid"],
    answerIndex: 1
  },
  {
    id: "12-10",
    question: "______________ was the tool recommended for installation to connect Python with MariaDB?",
    options: ["MariaDB Python connector", "Flask framework", "Visual Studio Code", "matplotlib library"],
    answerIndex: 0
  }
]
};


// ---------- UTILITY FUNCTIONS ----------
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildAllQuestions(weeksData) {
  const all = [];
  Object.keys(weeksData).forEach((wk) => {
    const qlist = weeksData[wk] || [];
    qlist.forEach((q) => all.push({ ...q, _week: Number(wk) }));
  });
  return all;
}

// ---------- MAIN COMPONENT ----------
export default function App() {
  const [selectedWeek, setSelectedWeek] = useState("all");
  const [mode, setMode] = useState("score"); // 'study' or 'score'
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [userChoices, setUserChoices] = useState({});
  const [scoreData, setScoreData] = useState({ correct: 0, attempted: 0 });

  useEffect(() => {
    setShowAnswer(false);
    setUserChoices({});
    setScoreData({ correct: 0, attempted: 0 });
    setCurrentIndex(0);

    if (selectedWeek === "all") {
      const all = buildAllQuestions(WEEKS_DATA);
      setQuestions(shuffleArray(all));
    } else {
      const wk = Number(selectedWeek);
      setQuestions(shuffleArray(WEEKS_DATA[wk] || []));
    }
  }, [selectedWeek]);

  const currentQ = questions[currentIndex] || null;
  const total = questions.length;
  const progressPercent = total === 0 ? 0 : Math.round(((currentIndex + 1) / total) * 100);

  function handleChooseOption(idx) {
    if (!currentQ) return;
    setUserChoices((prev) => ({ ...prev, [currentQ.id]: idx }));

    if (mode === "score") {
      setScoreData((prev) => ({
        correct: prev.correct + (idx === currentQ.answerIndex ? 1 : 0),
        attempted: prev.attempted + 1,
      }));
      setShowAnswer(true);
      setTimeout(() => {
        setShowAnswer(false);
        setCurrentIndex((ci) => Math.min(ci + 1, total - 1));
      }, 700);
    }
  }

  function handleNext() {
    setShowAnswer(false);
    setCurrentIndex((ci) => Math.min(ci + 1, total - 1));
  }

  function handlePrev() {
    setShowAnswer(false);
    setCurrentIndex((ci) => Math.max(0, ci - 1));
  }

  function revealAnswer() {
    setShowAnswer(true);
  }

  function resetSession() {
    setShowAnswer(false);
    setUserChoices({});
    setScoreData({ correct: 0, attempted: 0 });
    setCurrentIndex(0);
    if (selectedWeek === "all") {
      setQuestions(shuffleArray(buildAllQuestions(WEEKS_DATA)));
    } else {
      const wk = Number(selectedWeek);
      setQuestions(shuffleArray(WEEKS_DATA[wk] || []));
    }
  }

  return (
    <div className="container">
      <header>
        <h1>Carbon Accounting — MCQ Practice</h1>
        <div className="mode">Mode: {mode}</div>
      </header>

      <div className="controls">
        <select value={selectedWeek} onChange={(e) => setSelectedWeek(e.target.value)}>
          <option value="all">All Weeks (Random)</option>
          {Array.from({ length: 13 }).map((_, i) => (
            <option key={i} value={i}>{`Week ${i}`}</option>
          ))}
        </select>
        <button onClick={() => setMode(mode === "study" ? "score" : "study")}>Toggle Mode</button>
        <button onClick={resetSession}>Reset & Shuffle</button>
      </div>

      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      {total === 0 ? (
        <div>No questions found. Please add MCQs for this week.</div>
      ) : (
        <div className="question-box" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
          <h2>{currentQ?.question}</h2>
          {currentQ?.options.map((opt, idx) => {
            const chosen = userChoices[currentQ.id] === idx;
            const isCorrect = currentQ.answerIndex === idx;
            let cls = "option";
            if (chosen) cls += " selected";
            if (showAnswer) {
              if (isCorrect) cls += " correct";
              else if (chosen) cls += " wrong";
            }
            return (
              <div key={idx} className={cls} onClick={() => handleChooseOption(idx)}>
                {String.fromCharCode(65 + idx)}. {opt}
              </div>
            );
          })}

          {showAnswer && currentQ && (
            <div className="answer">
              Correct answer: {String.fromCharCode(65 + currentQ.answerIndex)} — {currentQ.options[currentQ.answerIndex]}
            </div>
          )}

          <div style={{ marginTop: "15px" }}>
            <button onClick={handlePrev} disabled={currentIndex === 0}>Prev</button>
            <button onClick={handleNext} disabled={currentIndex >= total - 1}>Next</button>
            {mode === "study" && <button onClick={revealAnswer}>Show Answer</button>}
          </div>

          {mode === "score" && (
            <div style={{ marginTop: "10px" }}>
              Score: {scoreData.correct} / {scoreData.attempted}
            </div>
          )}
        </div>
      )}

      <footer>
        Tip: Replace the WEEKS_DATA object with your 13 weeks of MCQs.
      </footer>
    </div>
  );
}
