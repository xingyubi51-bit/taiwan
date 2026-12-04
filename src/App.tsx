import { Shell } from "./components/Shell";
import { useRoute } from "./lib/router";
import Home from "./pages/Home";
import Sites, { SiteDetail } from "./pages/Sites";
import Equipment, { EquipmentDetail } from "./pages/Equipment";
import Timeline from "./pages/Timeline";
import CountryPage from "./pages/Country";
import Stats from "./pages/Stats";
import DataCenter from "./pages/DataCenter";
import Library from "./pages/Library";
import Mainland from "./pages/Mainland";
import MapPage from "./pages/MapPage";
import Units from "./pages/Units";
import LandingPage from "./pages/Landing";
import Aid from "./pages/Aid";
import Sim from "./pages/Sim";
import Media from "./pages/Media";
import Mobilize from "./pages/Mobilize";
import Industry from "./pages/Industry";
import PLA from "./pages/PLA";
import Arms from "./pages/Arms";
import Reform from "./pages/Reform";
import Drone from "./pages/Drone";
import Range from "./pages/Range";
import AntiLanding from "./pages/AntiLanding";
import AntiVideo from "./pages/AntiVideo";
import Inventory from "./pages/Inventory";
import Urban from "./pages/Urban";
import CityKit from "./pages/CityKit";
import { Link } from "./lib/router";

export default function App() {
  const { path, query } = useRoute();
  const qk = query.toString();
  const [a, b] = path;
  let page;
  switch (a) {
    case undefined:
      page = <Home />;
      break;
    case "mainland":
      page = <Mainland />;
      break;
    case "map":
      page = <MapPage />;
      break;
    case "units":
      page = <Units key={qk} />;
      break;
    case "landing":
      page = <LandingPage key={qk} />;
      break;
    case "aid":
      page = <Aid />;
      break;
    case "sim":
      page = <Sim key={query.get("scene") ?? ""} />;
      break;
    case "mobilize":
      page = <Mobilize />;
      break;
    case "industry":
      page = <Industry />;
      break;
    case "pla":
      page = <PLA key={qk} />;
      break;
    case "arms":
      page = <Arms key={query.get("tab") ?? ""} />;
      break;
    case "reform":
      page = <Reform key={query.get("tab") ?? ""} />;
      break;
    case "drone":
      page = <Drone key={query.get("tab") ?? ""} />;
      break;
    case "range":
      page = <Range key={query.get("w") ?? ""} />;
      break;
    case "antilanding":
      page = <AntiLanding key={(query.get("tab") ?? "") + (query.get("sys") ?? "")} />;
      break;
    case "urban":
      page = <Urban key={(query.get("tab") ?? "") + (query.get("id") ?? "")} />;
      break;
    case "avideo":
      page = <AntiVideo key={query.get("tab") ?? ""} />;
      break;
    case "citykit":
      page = <CityKit key={(query.get("tab") ?? "") + (query.get("id") ?? "")} />;
      break;
    case "inventory":
      page = <Inventory key={qk} />;
      break;
    case "media":
      page = <Media />;
      break;
    case "sites":
      page = b ? <SiteDetail key={b} slug={b} /> : <Sites key={qk} />;
      break;
    case "equipment":
      page = b ? <EquipmentDetail key={b} slug={b} /> : <Equipment key={qk} />;
      break;
    case "timeline":
      page = <Timeline key={qk} />;
      break;
    case "stats":
      page = <Stats />;
      break;
    case "us":
      page = <CountryPage code="US" />;
      break;
    case "japan":
      page = <CountryPage code="JP" />;
      break;
    case "china":
      page = <CountryPage code="CN" />;
      break;
    case "taiwan":
      page = <CountryPage code="TW" />;
      break;
    case "library":
      page = <Library key={(query.get("tab") ?? "") + (query.get("brief") ?? "")} />;
      break;
    case "data":
    case "admin":
      page = <DataCenter key={qk} />;
      break;
    default:
      page = (
        <div className="py-24 text-center">
          <p className="text-2xl font-bold text-white">404</p>
          <p className="mt-2 text-slate-400">页面不存在</p>
          <Link to="/" className="mt-4 inline-block text-sky-400 underline">返回首页</Link>
        </div>
      );
  }
  return <Shell>{page}</Shell>;
}
