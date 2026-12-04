/* =========================================================
   MADHURAA TECH — Project Data
   To add a project: add an object to the array below.
   Set "image" to the file path. Set "title" explicitly,
   or leave it out to auto-generate from the filename.
   ========================================================= */

export const projects = [
  { image: "assets/projects/AUTOMACTION_LINE_ASSEMBLY.jpg", title: "Automation Line Assembly", category: ["automation","assembly"] },
  { image: "assets/projects/LEAK_TESTING_SPM.jpg", title: "Leak Testing SPM", category: ["testing"] },
  { image: "assets/projects/DRY_LEAK_TESTING_SPM.jpg", title: "Dry Leak Testing SPM", category: ["testing"] },
  { image: "assets/projects/FUEL_GAUGE_TESTING_SPM.jpg", title: "Fuel Gauge Testing SPM", category: ["testing"] },
  { image: "assets/projects/HIGH_SPEED_MAGNETO_TESTING_MACHINE_UP_TO_17500_RPM.jpg", title: "High Speed Magneto Testing Machine", desc: "Up to 17,500 RPM.", category: ["testing"] },
  { image: "assets/projects/Testing Machine.jpeg", title: "Testing Machine", category: ["testing"] },
  { image: "assets/projects/SEAT_TESTING_SPM.jpg", title: "Seat Testing SPM", category: ["testing"] },
  { image: "assets/projects/TRACTOR_SEAT_TESTING_SPM_MACHINE.jpg", title: "Tractor Seat Testing SPM Machine", category: ["testing"] },
  { image: "assets/projects/WELDING_FIXTURE.jpg", title: "Welding Fixture", category: ["welding"] },
  { image: "assets/projects/AUTO_REVISING_SPM.jpg", title: "Auto Revising SPM for Welded Structure", category: ["welding","automation"] },
  { image: "assets/projects/TWIN_MITRING_SPM.jpg", title: "Twin Mitring SPM", category: ["machining","welding"] },
  { image: "assets/projects/HANDLE_BAR_DRILLING.jpg", title: "Handle Bar Drilling", category: ["drilling"] },
  { image: "assets/projects/TWIN_DRILLING_SPM.jpg", title: "Twin Drilling SPM", category: ["drilling"] },
  { image: "assets/projects/TWIN_BORING_SPM.jpg", title: "Twin Boring SPM", category: ["drilling","machining"] },
  { image: "assets/projects/TWIN_BORING_MACHINE.jpg", title: "Twin Boring Machine", category: ["drilling","machining"] },
  { image: "assets/projects/REAMING_SPM.jpg", title: "Reaming SPM", category: ["drilling","machining"] },
  { image: "assets/projects/25_TON_HYDRAULIC_PRESS.jpg", title: "25 Ton Hydraulic Press", category: ["pressing"] },
  { image: "assets/projects/DATE_PUNCHING_SPM.jpg", title: "Date Punching SPM", category: ["automation","pressing"] },
  { image: "assets/projects/PUMP_ASSY_SPM.jpg", title: "Pump Assembly SPM", category: ["assembly"] },
  { image: "assets/projects/EZ_TRAK_COVER_ASSEMBLY_SPM.jpg", title: "EZ Trak Cover Assembly SPM", category: ["assembly"] },
  { image: "assets/projects/HEMMING_SPM.jpg", title: "Hemming SPM", category: ["assembly"] },
  { image: "assets/projects/90_DEGREE_LIFTING_MECHANISM.jpg", title: "90 Degree Lifting Mechanism", category: ["assembly"] },
  { image: "assets/projects/BALL_BURNISHING_SPM.jpg", title: "Ball Burnishing SPM", category: ["machining"] },
  { image: "assets/projects/BALL_FURNISHING_SPM.jpg", title: "Ball Furnishing SPM", category: ["machining"] },
  { image: "assets/projects/PHERIPHERAL_ROLLING_SPM.jpg", title: "Peripheral Rolling SPM", category: ["machining"] },
  { image: "assets/projects/3_AXIS_NC_MACHINE.jpg", title: "3 Axis NC Machine", category: ["machining"] },
  { image: "assets/projects/TWIN_MARKINGSPM.jpg", title: "Twin Marking SPM", category: ["automation","inspection"] },
  { image: "assets/projects/AUTOMATIC_WEIGHING_MACHINE.jpg", title: "Automatic Weighing Machine", category: ["automation","testing"] },
  { image: "assets/projects/WATER_CLEANING_SETUP.jpg", title: "Water Cleaning Setup", category: ["automation","inspection"] },
  { image: "assets/projects/XLN_SODRING_CLEANING_SPM.jpg", title: "XLN Sodring Cleaning SPM", category: ["automation","inspection"] }
];

/* Generate a human-readable title from a filename */
export function titleFromFilename(file){
  const base = file.split("/").pop().replace(/\.[a-z0-9]+$/i,"");
  return base.split(/[-_]+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

/* Resolve a project's display title */
export function projectTitle(p){
  if(p.title && p.title.trim()) return p.title;
  return titleFromFilename(p.image);
}
