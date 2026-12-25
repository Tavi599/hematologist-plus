import { Navigate, Route, Routes } from 'react-router'

import { AntibacterialsPage } from '../pages/AntibacterialsPage/AntibacterialsPage'
import { AntifungalsAntiviralsPage } from '../pages/AntifungalsAntiviralsPage/AntifungalsAntiviralsPage'
import { CalculatorPage } from '../pages/CalculatorPage/CalculatorPage'
import { FreeSheetPage } from '../pages/FreeSheetPage/FreeSheetPage'
import { DiseaseDetailPage } from '../pages/DiseaseDetailPage/DiseaseDetailPage'
import { PathwayPage } from '../pages/PathwayPage/PathwayPage'
import { DiseasesPage } from '../pages/DiseasesPage/DiseasesPage'
import { DrugPage } from '../pages/DrugPage/DrugPage'
import { DrugsPage } from '../pages/DrugsPage/DrugsPage'
import { EmergenciesPage } from '../pages/EmergenciesPage/EmergenciesPage'
import { EmergencyPage } from '../pages/EmergencyPage/EmergencyPage'
import { GuidePage } from '../pages/GuidePage/GuidePage'
import { GuidesPage } from '../pages/GuidesPage/GuidesPage'
import { HandbookChapterPage } from '../pages/HandbookChapterPage/HandbookChapterPage'
import { HandbookPage } from '../pages/HandbookPage/HandbookPage'
import { InteractionsPage } from '../pages/InteractionsPage/InteractionsPage'
import { NeedPage } from '../pages/NeedPage/NeedPage'
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage'
import { LibraryPage } from '../pages/LibraryPage/LibraryPage'
import { ProposalsPage } from '../pages/ProposalsPage/ProposalsPage'
import { ScoresPage } from '../pages/ScoresPage/ScoresPage'
import { SourcesPage } from '../pages/SourcesPage/SourcesPage'
import { AppLayout } from './layout/AppLayout'
import { routes } from './routes'

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to={routes.calculator} replace />} />
        <Route path={routes.calculator} element={<CalculatorPage />} />
        <Route path={routes.freeSheet} element={<FreeSheetPage />} />
        <Route path={routes.need} element={<NeedPage />} />
        <Route path={routes.diseases} element={<DiseasesPage />} />
        <Route path={`${routes.diseases}/:slug`} element={<DiseaseDetailPage />} />
        <Route path={`${routes.diseases}/:slug/pathways`} element={<PathwayPage />} />
        <Route path={routes.emergencies} element={<EmergenciesPage />} />
        <Route path={`${routes.emergencies}/:id`} element={<EmergencyPage />} />
        <Route path={routes.guides} element={<GuidesPage />} />
        <Route path={`${routes.guides}/:id`} element={<GuidePage />} />
        <Route path={routes.drugs} element={<DrugsPage />} />
        <Route path={`${routes.drugs}/:id`} element={<DrugPage />} />
        <Route path={routes.scores} element={<ScoresPage />} />
        <Route path={routes.interactions} element={<InteractionsPage />} />
        <Route path={routes.antibacterials} element={<AntibacterialsPage />} />
        <Route path={routes.antifungalsAntivirals} element={<AntifungalsAntiviralsPage />} />
        <Route path={routes.handbook} element={<HandbookPage />} />
        <Route path={`${routes.handbook}/:number`} element={<HandbookChapterPage />} />
        <Route path={routes.sources} element={<SourcesPage />} />
        <Route path={routes.proposals} element={<ProposalsPage />} />
        <Route path={routes.library} element={<LibraryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
