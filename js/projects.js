/* =========================================================
   MADHURAA TECH — Project Data
   ---------------------------------------------------------
   To add a new project: copy one object below, change the
   "image" path and (optionally) set "title", "category"
   and "desc". If you omit "title", it is generated from
   the filename automatically (e.g. "multi-head-drilling-spm.jpg"
   becomes "Multi Head Drilling SPM").
   ========================================================= */

export const projects = [
  { image: "assets/projects/assembly-line-automation.jpg", title: "Assembly Line Automation with Conveyor", category: ["automation","assembly"] },
  { image: "assets/projects/functional-testing-data-logging.jpg", title: "Functional Testing with Data Logging and Barcode Printing SPM", category: ["testing","automation"] },
  { image: "assets/projects/leak-testing-spm.jpg", title: "Leak Testing SPM for Fuel Tank and Muffler", category: ["testing"] },
  { image: "assets/projects/wet-dry-leak-testing.jpg", title: "Wet and Dry Leak Testing SPM", category: ["testing"] },
  { image: "assets/projects/barcode-marking-spm.jpg", title: "Barcode Scanner with Marking SPM", category: ["automation","inspection"] },
  { image: "assets/projects/robot-welding-station.jpg", title: "Multi Fixture Robot Welding Station", category: ["welding","assembly"] },
  { image: "assets/projects/robot-welding-fixtures.jpg", title: "Robot Welding Fixtures", category: ["welding"] },
  { image: "assets/projects/multi-head-drilling-spm.jpg", title: "Multi Head Drilling SPM", category: ["drilling","machining"] },
  { image: "assets/projects/twin-boring-spm.jpg", title: "Twin Boring SPM and Fine Boring SPM", category: ["drilling","machining"] },
  { image: "assets/projects/rotary-welding-spm.jpg", title: "Rotary Welding SPM / Robot Welding SPM", category: ["welding"] },
  { image: "assets/projects/hydraulic-pneumatic-assembly-spm.jpg", title: "Hydraulic / Pneumatic Assembly SPM", category: ["assembly","pressing"] },
  { image: "assets/projects/hydraulic-pneumatic-pressing-spm.jpg", title: "Hydraulic / Pneumatic Pressing SPM", category: ["pressing"] },
  { image: "assets/projects/pick-and-place-automation.jpg", title: "Pick and Place Automation", category: ["automation","assembly"] },
  { image: "assets/projects/high-pressure-flushing.jpg", title: "High Pressure Flushing with Cleaning SPM", category: ["automation","inspection"] },
  { image: "assets/projects/spot-welding-spm.jpg", title: "Spot Welding SPM", category: ["welding"] },
  { image: "assets/projects/multi-torch-welding-spm.jpg", title: "Multi Torch Welding SPM", category: ["welding"] },
  { image: "assets/projects/auto-revising-spm.jpg", title: "Auto Revising SPM for Welded Structure", category: ["welding","automation"] },
  { image: "assets/projects/ball-burnishing-spm.jpg", title: "Ball Burnishing SPM", category: ["machining"] },
  { image: "assets/projects/engraving-spm.jpg", title: "Rotary, Cavity and Flat Surface Engraving SPM", category: ["machining","inspection"] },
  { image: "assets/projects/muffler-hemming-spm.jpg", title: "Muffler Hemming SPM", category: ["assembly","welding"] },
  { image: "assets/projects/semi-automatic-welding-spm.jpg", title: "Multi Torch Semi Automatic Welding SPM", category: ["welding"] }
];

/* Generate a human-readable title from a filename, e.g.
   "multi-head-drilling-spm.jpg" -> "Multi Head Drilling SPM" */
export function titleFromFilename(file){
  const base = file.split("/").pop().replace(/\.[a-z0-9]+$/i,"");
  return base.split(/[-_]+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/* Resolve a project's display title (manual or generated) */
export function projectTitle(p){
  if(p.title && p.title.trim()) return p.title;
  return titleFromFilename(p.image);
}
