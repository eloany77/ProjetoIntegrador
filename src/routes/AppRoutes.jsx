import { BrowserRouter } from "react-router-dom";
import ApoioPetLanding from "../components/ApoioPetLanding.js";

function AppRoutes() {
    return(
        <BrowserRouter>
        <Routes>
          <ApoioPetLanding />
        </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes