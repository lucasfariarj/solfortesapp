'use client'
import { useState, useMemo } from 'react'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import MetricsBar from '@/components/MetricsBar'
import PipelineView from '@/components/PipelineView'
import ContactsView from '@/components/ContactsView'
import ActivitiesView from '@/components/ActivitiesView'
import FilterPanel from '@/components/FilterPanel'
import SettingsModal from '@/components/SettingsModal'
import DealDetailPage from '@/components/deal/DealDetailPage'
import NewProjectModal from '@/components/NewProjectModal'
import { ViewType, Filters, Deal, StageConfig } from '@/types'
import { initialDeals, initialContacts, initialActivities, DEFAULT_STAGES } from '@/lib/data'
import { mockDealDetail } from '@/lib/dealDetail'

const allOwners = Array.from(new Set(initialDeals.map(d => d.owner)))
const allTags   = Array.from(new Set(initialDeals.flatMap(d => d.tags))).filter(Boolean)

function buildDefaultFilters(stages: StageConfig[]): Filters {
  return {
    stages: stages.map(s => s.id),
    owners: allOwners,
    tags: allTags,
    overdueOnly: false,
    minValue: 0,
    maxValue: 100000,
    search: '',
  }
}

function countActiveFilters(f: Filters, stages: StageConfig[]): number {
  let n = 0
  if (f.stages.length < stages.length)                               n++
  if (f.owners.length < allOwners.length)                            n++
  if (allTags.length > 0 && f.tags.length < allTags.length)         n++
  if (f.overdueOnly)                                                 n++
  if (f.minValue > 0 || f.maxValue < 100000)                        n++
  if (f.search.trim())                                               n++
  return n
}

let nextId = 100

export default function CRMPage() {
  const [stages,       setStages]       = useState<StageConfig[]>(DEFAULT_STAGES)
  const [deals,        setDeals]        = useState<Deal[]>(initialDeals)
  const [view,         setView]         = useState<ViewType>('pipeline')
  const [filters,      setFilters]      = useState<Filters>(buildDefaultFilters(DEFAULT_STAGES))
  const [filterOpen,   setFilterOpen]   = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [newProjectOpen, setNewProjectOpen] = useState(false)
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null)

  function handleStagesChange(newStages: StageConfig[]) {
    setStages(newStages)
    setFilters(f => ({
      ...f,
      stages: newStages.map(s => s.id).filter(id =>
        f.stages.includes(id) || !stages.find(s => s.id === id)
      ),
    }))
  }

  function handleNewProject(deal: Omit<Deal, 'id'>) {
    const newDeal: Deal = { ...deal, id: String(++nextId) }
    setDeals(ds => [newDeal, ...ds])
  }

  const filteredDeals = useMemo(() => {
    return deals.filter(deal => {
      if (!filters.stages.includes(deal.stage))                                return false
      if (!filters.owners.includes(deal.owner))                                return false
      if (allTags.length > 0 && deal.tags.length > 0 &&
          !deal.tags.some(t => filters.tags.includes(t)))                      return false
      if (filters.overdueOnly && !deal.overdue)                                return false
      if (deal.value < filters.minValue || deal.value > filters.maxValue)      return false
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase()
        if (!deal.title.toLowerCase().includes(q) &&
            !deal.company.toLowerCase().includes(q))                           return false
      }
      return true
    })
  }, [filters, deals])

  const dealDetail = selectedDeal ? {
    ...mockDealDetail,
    id: selectedDeal.id,
    title: selectedDeal.title,
    stage: selectedDeal.stage,
    owner: selectedDeal.owner,
    ownerInitials: selectedDeal.ownerInitials,
    ownerColor: selectedDeal.ownerColor,
    value: selectedDeal.value,
    client: {
      ...mockDealDetail.client,
      name: selectedDeal.owner,
      company: selectedDeal.company,
    },
  } : null

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar
        view={view}
        onViewChange={(v) => { setSelectedDeal(null); setView(v) }}
        onSettingsOpen={() => setSettingsOpen(true)}
      />

      <div className="flex flex-col flex-1 overflow-hidden">
        {selectedDeal && dealDetail ? (
          <DealDetailPage
            deal={dealDetail}
            onBack={() => setSelectedDeal(null)}
          />
        ) : (
          <>
            <Topbar
              view={view}
              filters={filters}
              onFiltersChange={setFilters}
              filterCount={countActiveFilters(filters, stages)}
              onFilterOpen={() => setFilterOpen(true)}
              onAdd={() => setNewProjectOpen(true)}
            />

            {view === 'pipeline' && <MetricsBar deals={filteredDeals} />}

            {view === 'pipeline' && (
              <div className="flex flex-1 overflow-hidden">
                <PipelineView
                  deals={filteredDeals}
                  stages={stages}
                  onDealClick={setSelectedDeal}
                  onStagesChange={handleStagesChange}
                />
              </div>
            )}

            {view === 'contacts' && (
              <div className="flex flex-1 overflow-hidden">
                <ContactsView contacts={initialContacts} />
              </div>
            )}

            {view === 'activities' && (
              <div className="flex flex-1 overflow-hidden">
                <ActivitiesView activities={initialActivities} />
              </div>
            )}
          </>
        )}
      </div>

      <FilterPanel
        open={filterOpen}
        filters={filters}
        onFiltersChange={setFilters}
        onClose={() => setFilterOpen(false)}
        stages={stages}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      <NewProjectModal
        open={newProjectOpen}
        stages={stages}
        onClose={() => setNewProjectOpen(false)}
        onSave={handleNewProject}
      />
    </div>
  )
}
