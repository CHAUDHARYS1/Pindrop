import { useState } from 'react'
import { TRIPS } from './data.js'
import { MapView, TopBar, BottomSheet } from './components/map/MapView.jsx'
import { Detail } from './components/detail/Detail.jsx'
import { TabBar } from './components/TabBar.jsx'
import { AddMenu } from './components/modals/AddMenu.jsx'
import { NewTrip } from './components/modals/NewTrip.jsx'
import { AddStop } from './components/modals/AddStop.jsx'
import { AddCharging } from './components/modals/AddCharging.jsx'
import { AddGas } from './components/modals/AddGas.jsx'
import { AddPerson } from './components/modals/AddPerson.jsx'
import { FuelLog } from './components/modals/FuelLog.jsx'
import { TripsList } from './components/screens/TripsList.jsx'
import { Stats } from './components/screens/Stats.jsx'
import { People } from './components/screens/People.jsx'
import { Settings, BackupBanner } from './components/screens/Settings.jsx'
import { Profile } from './components/screens/Profile.jsx'

export default function App() {
  const [selectedId, setSelectedId]       = useState(null)
  const [detailPage, setDetailPage]       = useState('Stay')
  const [zoom, setZoom]                   = useState(1)
  const [screen, setScreen]               = useState('map')   // map | trips | stats | people | settings | profile
  const [modal, setModal]                 = useState(null)    // addmenu | newtrip | addstop | charge | gas | person | fuellog
  const [showBackupBanner, setBackupBanner] = useState(true)

  const trip = TRIPS.find(t => t.id === selectedId)
  const closeModal = () => setModal(null)

  const selectTrip = (id) => { setSelectedId(id); setDetailPage('Stay') }

  function bodyForScreen() {
    switch (screen) {
      case 'map': return (
        <>
          <MapView
            trips={TRIPS} selectedId={selectedId}
            onSelect={selectTrip} zoom={zoom} onZoomChange={setZoom}
          />
          <TopBar onSettings={() => setScreen('settings')} />
          {showBackupBanner && !trip && (
            <BackupBanner
              days={9}
              onBackup={() => { setBackupBanner(false); setScreen('settings') }}
              onDismiss={() => setBackupBanner(false)}
            />
          )}
          <BottomSheet trips={TRIPS} onSelect={selectTrip} selectedId={selectedId} />
          {trip && (
            <Detail
              trip={trip}
              onClose={() => setSelectedId(null)}
              page={detailPage}
              setPage={setDetailPage}
              onLogFuel={() => setModal('fuellog')}
              onAddStop={() => setModal('addstop')}
              onAddPerson={() => setModal('person')}
            />
          )}
        </>
      )
      case 'trips':
        return <TripsList onPick={(id) => { setScreen('map'); selectTrip(id) }} onNew={() => setModal('newtrip')} />
      case 'stats':
        return <Stats onBack={() => setScreen('map')} />
      case 'people':
        return <People onAdd={() => setModal('person')} />
      case 'settings':
        return <Settings onBack={() => setScreen('map')} onOpenProfile={() => setScreen('profile')} />
      case 'profile':
        return <Profile onBack={() => setScreen('settings')} />
      default:
        return null
    }
  }

  return (
    <div style={{
      width: 402, height: 874, position: 'relative', overflow: 'hidden',
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
      background: '#faf6ef',
      borderRadius: 12,
      boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
    }}>
      {bodyForScreen()}

      {/* Tab bar — hidden when trip detail or modal is open */}
      {!trip && !modal && screen !== 'profile' && (
        <TabBar
          active={screen}
          onChange={setScreen}
          onCenterTap={() => setModal('addmenu')}
        />
      )}

      {/* Modals */}
      {modal === 'addmenu' && (
        <AddMenu
          onClose={closeModal}
          onPick={(id) => {
            if      (id === 'trip')   setModal('newtrip')
            else if (id === 'stop')   setModal('addstop')
            else if (id === 'charge') setModal('charge')
            else if (id === 'gas')    setModal('gas')
            else if (id === 'person') setModal('person')
            else if (id === 'photo')  setModal('addstop')
          }}
        />
      )}
      {modal === 'newtrip'  && <NewTrip      onBack={closeModal} onSave={closeModal} />}
      {modal === 'addstop'  && <AddStop      onBack={closeModal} onSave={closeModal} trip={trip} />}
      {modal === 'charge'   && <AddCharging  onBack={closeModal} onSave={closeModal} trip={trip} />}
      {modal === 'gas'      && <AddGas       onBack={closeModal} onSave={closeModal} trip={trip} />}
      {modal === 'person'   && <AddPerson    onBack={closeModal} onSave={closeModal} trip={trip} />}
      {modal === 'fuellog'  && trip && (
        <FuelLog
          trip={trip} onBack={closeModal}
          onAddCharge={() => setModal('charge')}
          onAddGas={() => setModal('gas')}
        />
      )}
    </div>
  )
}
