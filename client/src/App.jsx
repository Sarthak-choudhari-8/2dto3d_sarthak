import { useState } from "react";
import "../design/main.css";
import axios from "axios";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";


function ModelViewer({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={2} />;
}

function App() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [modelUrl, setModelUrl] = useState(null);

  const handleImageUpload = (event) => {

    const file = event.target.files[0];

    if (!file){
       return;
    }

    setImage(file);

    const previewURL = URL.createObjectURL(file);
    setPreview(previewURL);
  };

  const generateModel = async () => {
   try {

    // image canot be sent directly to backend so converting it to multipart formdata ..
    const formData = new FormData();
    formData.append("image", image);

    const response = await axios.post(
      "http://localhost:5000/generate",
      formData
    );

    console.log(response.data);

    setModelUrl(response.data.modelURL);

  } catch (error) {
    console.error(error);
  }
  };


  const downloadModel = () => {
    const link = document.createElement("a");
    link.href = modelUrl;
    link.download = "model.glb";
    link.click();
  };

  return (

    <div className="page">

      <h1 className="title">2d to 3D Model Generator</h1>

      <div className="top-section">
{/* for input section and genearte button */}
        <div className="left-panel">

          <p>Upload an image to generate a 3D model</p>

          <input type="file" accept="image/*" onChange={handleImageUpload} />

          <button onClick={generateModel}>
            Generate 3D Model
          </button>

          

        </div>

{/* for image previeww */}
        <div className="right-panel">

          {preview && (
            <div className="preview_box">

              <h3>Image Preview</h3>

              <img
              
                className="preview_box_img"
                src={preview}
                alt="preview"
              />

            </div>
          )}

        </div>

      </div>


      {modelUrl && (


// this section renders 3d model..
        <div className="canvas-section">

          <Canvas camera={{ position: [0, 0, 5] }}>

            <ambientLight intensity={1} />
            <directionalLight position={[2, 2, 2]} />

            <ModelViewer url={modelUrl} />

            <OrbitControls />

          </Canvas>

     <button className="download-btn" onClick={downloadModel}>
              Download model file
            </button>
        </div>

      )}

    </div>
  );
}

export default App;