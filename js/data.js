/* ============================================================
   data.js — All seed data for Luxury Stay Hotel
   All datasets declared as const arrays.
   app.js will copy these to localStorage on first load.
   ============================================================ */

const SEED_USERS = [
  { id:"u1", username:"owner",        password:"owner123",    role:"super_admin",  name:"James Harrington" },
  { id:"u2", username:"manager",      password:"manager123",  role:"manager",      name:"Sophie Laurent"   },
  { id:"u3", username:"reception",    password:"reception123",role:"receptionist", name:"Marco Reyes"      },
  { id:"u4", username:"electrician1", password:"demo123",     role:"employee",     name:"Carlos Diaz"      },
  { id:"u5", username:"guest",        password:"guest123",    role:"guest",        name:"Isabella Chen"    }
];

const SEED_EMPLOYEES = [
  // Front Office
  { id:"e1",  name:"Marco Reyes",      department:"Front Office",    role:"Receptionist",            salary:3200, username:"reception",    password:"reception123", status:"active"   },
  { id:"e2",  name:"Ava Thompson",     department:"Front Office",    role:"Concierge",               salary:2900, username:"concierge1",   password:"demo123",      status:"active"   },
  { id:"e3",  name:"Leo Martinez",     department:"Front Office",    role:"Bellboy",                 salary:2200, username:"bellboy1",     password:"demo123",      status:"active"   },
  // Housekeeping
  { id:"e4",  name:"Rita Bloom",       department:"Housekeeping",    role:"Housekeeping Supervisor", salary:2600, username:"rita1",        password:"demo123",      status:"active"   },
  { id:"e5",  name:"Nina Osei",        department:"Housekeeping",    role:"Room Attendant",          salary:2100, username:"nina1",        password:"demo123",      status:"on_leave" },
  // Maintenance
  { id:"e6",  name:"Carlos Diaz",      department:"Maintenance",     role:"Electrician",             salary:2800, username:"electrician1", password:"demo123",      status:"active"   },
  { id:"e7",  name:"Ben Park",         department:"Maintenance",     role:"Plumber",                 salary:2700, username:"plumber1",     password:"demo123",      status:"active"   },
  // Food & Beverage
  { id:"e8",  name:"David Kim",        department:"Food & Beverage", role:"Head Chef",               salary:4200, username:"chef1",        password:"demo123",      status:"active"   },
  { id:"e9",  name:"Grace Lim",        department:"Food & Beverage", role:"Waiter",                  salary:2300, username:"waiter1",      password:"demo123",      status:"active"   },
  { id:"e10", name:"Hugo Silva",       department:"Food & Beverage", role:"Bartender",               salary:2500, username:"bartender1",   password:"demo123",      status:"active"   },
  // Security
  { id:"e11", name:"Omar Hassan",      department:"Security",        role:"Security Guard",          salary:2400, username:"guard1",       password:"demo123",      status:"active"   },
  { id:"e12", name:"Tara Nguyen",      department:"Security",        role:"Security Guard",          salary:2400, username:"guard2",       password:"demo123",      status:"active"   }
];

const SEED_ROOMS = [
  // Standard rooms (floor 1)
  { id:"r1",  number:"101", type:"Standard", floor:1, price:280,  status:"available", capacity:2 },
  { id:"r2",  number:"102", type:"Standard", floor:1, price:280,  status:"occupied",  capacity:2 },
  { id:"r3",  number:"103", type:"Standard", floor:1, price:295,  status:"available", capacity:2 },
  { id:"r4",  number:"104", type:"Standard", floor:1, price:295,  status:"available", capacity:2 },
  { id:"r5",  number:"105", type:"Standard", floor:1, price:310,  status:"occupied",  capacity:2 },
  // Deluxe rooms (floor 2)
  { id:"r6",  number:"201", type:"Deluxe",   floor:2, price:480,  status:"available", capacity:2 },
  { id:"r7",  number:"202", type:"Deluxe",   floor:2, price:480,  status:"occupied",  capacity:3 },
  { id:"r8",  number:"203", type:"Deluxe",   floor:2, price:520,  status:"available", capacity:3 },
  { id:"r9",  number:"204", type:"Deluxe",   floor:2, price:520,  status:"reserved",  capacity:2 },
  { id:"r10", number:"205", type:"Deluxe",   floor:2, price:550,  status:"available", capacity:4 },
  // Suites (floor 3-5)
  { id:"r11", number:"301", type:"Suite",    floor:3, price:1200, status:"available", capacity:4 },
  { id:"r12", number:"401", type:"Suite",    floor:4, price:1400, status:"occupied",  capacity:4 },
  { id:"r13", number:"501", type:"Suite",    floor:5, price:3500, status:"available", capacity:6 }
];

const SEED_GUESTS = [
  {
    id:"g1", name:"Isabella Chen",   email:"isabella@email.com",
    phone:"555-0101", roomId:"r2",  checkIn:"2025-06-01", checkOut:"2025-06-08",
    username:"guest", password:"guest123"
  },
  {
    id:"g2", name:"Thomas Reid",     email:"thomas@email.com",
    phone:"555-0102", roomId:"r5",  checkIn:"2025-06-03", checkOut:"2025-06-09",
    username:"", password:""
  },
  {
    id:"g3", name:"Amara Osei",      email:"amara@email.com",
    phone:"555-0103", roomId:"r7",  checkIn:"2025-06-04", checkOut:"2025-06-11",
    username:"", password:""
  },
  {
    id:"g4", name:"Liam Hoffman",    email:"liam@email.com",
    phone:"555-0104", roomId:"r12", checkIn:"2025-06-05", checkOut:"2025-06-12",
    username:"", password:""
  },
  {
    id:"g5", name:"Yuki Tanaka",     email:"yuki@email.com",
    phone:"555-0105", roomId:"r9",  checkIn:"2025-06-10", checkOut:"2025-06-15",
    username:"", password:""
  }
];

const SEED_REVENUE = [
  { month:"Jan", revenue:42000, occupancy:62 },
  { month:"Feb", revenue:38000, occupancy:58 },
  { month:"Mar", revenue:51000, occupancy:71 },
  { month:"Apr", revenue:47000, occupancy:67 },
  { month:"May", revenue:55000, occupancy:74 },
  { month:"Jun", revenue:61000, occupancy:79 },
  { month:"Jul", revenue:68000, occupancy:84 },
  { month:"Aug", revenue:72000, occupancy:88 },
  { month:"Sep", revenue:58000, occupancy:76 },
  { month:"Oct", revenue:49000, occupancy:69 },
  { month:"Nov", revenue:44000, occupancy:63 },
  { month:"Dec", revenue:76000, occupancy:91 }
];
