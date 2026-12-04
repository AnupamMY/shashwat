import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { TransitionProvider } from './lib/transition.jsx';
import Chrome from './components/site/Chrome.jsx';
import Splash from './pages/Splash.jsx';
import { currentFloorLight, viewOf, viewSrc } from './pages/floorData.js';
import { loadPanorama } from './lib/panoramaImages.js';
import { project } from './data/project.js';

function loadable(load) {
  let pending;
  function preload() {
    return pending ??= load().catch(error => {
      pending = undefined;
      throw error;
    });
  }
  return { Component: lazy(preload), preload };
}

const { Component: ContentsMenu, preload: loadContentsMenu } = loadable(() => import('./menu/ContentsMenu.jsx'));
const { Component: Legacy, preload: loadLegacy } = loadable(() => import('./pages/Legacy.jsx'));
const { Component: Address, preload: loadAddress } = loadable(() => import('./pages/Address.jsx'));
const { Component: Story, preload: loadStory } = loadable(() => import('./pages/Story.jsx'));
const { Component: Residences, preload: loadResidences } = loadable(() => import('./pages/Residences.jsx'));
const { Component: FloorPlans, preload: loadFloorPlans } = loadable(() => import('./pages/FloorPlans.jsx'));
const { Component: Amenities, preload: loadAmenities } = loadable(() => import('./pages/Amenities.jsx'));
const { Component: GoldenHour, preload: loadGoldenHour } = loadable(() => import('./pages/GoldenHour.jsx'));
const { Component: Specifications, preload: loadSpecifications } = loadable(() => import('./pages/Specifications.jsx'));
const { Component: Contact, preload: loadContact } = loadable(() => import('./pages/Contact.jsx'));
const { Component: NotFound } = loadable(() => import('./pages/NotFound.jsx'));
const { Component: Location, preload: loadLocation } = loadable(() => import('./pages/Location.jsx'));
const { Component: Apartment, preload: loadApartment } = loadable(() => import('./pages/Apartment.jsx'));
const { Component: Lobby360, preload: loadLobby } = loadable(() => import('./pages/Lobby360.jsx'));
const { Component: AmenityView, preload: loadAmenity } = loadable(() => import('./pages/AmenityView.jsx'));

const routeLoaders = {
  '/menu': loadContentsMenu, '/legacy': loadLegacy, '/address': loadAddress,
  '/location': loadLocation, '/story': loadStory, '/residences': loadResidences,
  '/floor-plans': loadFloorPlans, '/apartment': loadApartment, '/amenities': loadAmenities,
  '/golden-hour': loadGoldenHour, '/specifications': loadSpecifications, '/contact': loadContact,
};

function preloadRoute(destination) {
  const path = destination.split(/[?#]/, 1)[0].replace(/\/$/, '') || '/';
  const viewPath = /^\/floor-plans\/view-(\d+)\/?$/.exec(path);
  if (viewPath) {
    const view = viewOf(Number(viewPath[1]));
    if (view) loadPanorama(viewSrc(view, currentFloorLight()));
    return loadFloorPlans();
  }
  if (path.startsWith('/floor-plans/')) return loadFloorPlans();
  if (path === '/lobby/360') {
    loadPanorama(project.lobby.pano);
    return loadLobby();
  }
  if (path.startsWith('/amenities/')) {
    const scene = project.amenities.items.find(({ id }) => path === '/amenities/' + id);
    if (scene?.pano) loadPanorama(scene.pano);
    return loadAmenity();
  }
  return routeLoaders[path]?.();
}

export default function App() {
  return (
    <TransitionProvider preload={preloadRoute}>
      <Chrome />
      <Suspense fallback={<div className="page plum-bg" />}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/home" element={<Navigate to="/menu" replace />} />
          <Route path="/menu" element={<ContentsMenu />} />
          <Route path="/legacy" element={<Legacy />} />
          <Route path="/address" element={<Address />} />
          <Route path="/location" element={<Location />} />
          <Route path="/lobby" element={<Navigate to="/lobby/360" replace />} />
          <Route path="/lobby/360" element={<Lobby360 />} />
          <Route path="/story" element={<Story />} />
          <Route path="/residences" element={<Residences />} />
          <Route path="/floor-plans" element={<FloorPlans />} />
          <Route path="/floor-plans/:planId" element={<FloorPlans />} />
          <Route path="/apartment" element={<Apartment />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/amenities/:id" element={<AmenityView />} />
          <Route path="/golden-hour" element={<GoldenHour />} />
          <Route path="/specifications" element={<Specifications />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

    </TransitionProvider>
  );
}
