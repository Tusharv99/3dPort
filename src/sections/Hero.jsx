import { Canvas } from "@react-three/fiber"
import { PerspectiveCamera } from '@react-three/drei';
import HackerRoom from "../components/HackerRoom"
import { Suspense } from "react";
import CanvasLoader from "../components/CanvasLoader";
import { useMediaQuery } from "react-responsive";
import {calculateSizes} from "../constants/index.js"
import Target from "../components/Target.jsx";
import ReactLogo from "../components/ReactLogo.jsx";
import Rings from "../components/Rings.jsx";
import Cube from "../components/Cube.jsx";
import HeroCamera from "../components/HeroCamera.jsx";
import Button from "../components/Button.jsx";


const Hero = () => {

   
    
    const isSmall = useMediaQuery({maxWidth:440})
    const isMobile = useMediaQuery({maxWidth:768})
    const isTablet = useMediaQuery({maxWidth:768 ,minWidth:1024})

    const sizes = calculateSizes(isSmall,isMobile,isTablet)

  

  return (
    <section className="min-h-screen w-full flex flex-col relative" id="home">
      <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3">
            <p className="sm:text-3xl text-xl  font-medium text-white font-generalsans text-center">Hi ,I Am VERMA <span className="waving-hand">👋🏼</span></p>
            <p className="hero_tag text-gray_gradient">Building Websites</p>
      </div>

      <div className="w-full h-full absolute inset-0">
        
        <Canvas className="w-full h-full">
          <Suspense fallback={<CanvasLoader/>}>
         <PerspectiveCamera makeDefault position={[0, 0, 25]} />
         <HeroCamera isMobile={isMobile}>
           <HackerRoom
                     position={sizes.deskPosition} 
                     rotation={[0,-Math.PI,0]}
                     scale={sizes.deskScale}
                     />
         </HeroCamera>
                     <group>
                      <Target position={sizes.targetPosition}/>
                      <ReactLogo position={sizes.reactLogoPosition}/>
                      <Rings position={sizes.ringPosition} />
                      <Cube position={sizes.cubePosition} />
                     </group>
            <ambientLight intensity={1} />
           <directionalLight position={[10, 10,10]} intensity={0.5} />
          </Suspense>
        </Canvas>
      </div>

       <div className="absolute bottom-7 left-0 right-0 w-full z-10 c-space">
                  <a href="#contact" className="w-fit">
                        <Button name="Let's work together" isBeam containerClass="sm:w-fit w-full sm:min-w-96 "/>
                  </a>
       </div>

   </section>
  )
}

export default Hero