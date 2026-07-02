Drop real GLB car models here and they load automatically (no code change):
  - supercar.glb
  - f1car.glb
  - supercar2.glb
MasterCarViewer tries useGLTF first and falls back to the PBR primitive car
only if a file is missing. Mesh names containing body/glass/chrome/wheel/caliper
get the matching material; everything else gets the paint material.
