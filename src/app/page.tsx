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
import { ViewType, Filters } from '@/types'
import { initialDeals, initialContacts, initialActivities, STAGE_ORDER } from '@/lib/data'

const allOwners = Array.from(new Set(initialDeals.map(d => d.owner)))
const allTags   = Array.from(new Set(initialDeals.flatMap(d => d.tags))).filter(Boolean)

const defaultFilters: Filters = {
  stages: [...STAGE_ORDER],
  owners: allOwners,
  tags: allTags,
  overdueOnly: false,
  minValue: 0,
  maxValue: 100000,
  search: '',
}

function countActiveFilters(f: Filters): number {
  let n = 0
  if (f.stages.length < STAGE_ORDER.length)                              n++
  if (f.owners.length < allOwners.length)                                n++
  if (allTags.length > 0 && f.tags.length < allTags.length)             n++
  if (f.overdueOnly)                                                     n++
  if (f.minValue > 0 || f.maxValue < 100000)                            n++
  if (f.search.trim())                                                   n++
  return n
}

export default function CRMPage() {
  const [view,         setView]         = useState<ViewType>('pipeline')
  const [filters,      setFilters]      = useState<Filters>(defaultFilters)
  const [filterOpen,   setFilterOpen]   = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  const filteredDeals = useMemo(() => {
    return initialDeals.filter(deal => {
      if (!filters.stages.includes(deal.stage))                                          return false
      if (!filters.owners.includes(deal.owner))                                          return false
      if (allTags.length > 0 && deal.tags.length > 0 &&
          !deal.tags.some(t => filters.tags.includes(t)))                                return false
      if (filters.overdueOnly && !deal.overdue)                                          return false
      if (deal.value < filters.minValue || deal.value > filters.maxValue)                return false
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase()
        if (!deal.title.toLowerCase().includes(q) &&
            !deal.company.toLowerCase().includes(q))                                     return false
      }
      return true
    })
  }, [filters])

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Sidebar
        view={view}
        onViewChange={setView}
        onSettingsOpen={() => setSettingsOpen(true)}
      />

      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar
          view={view}
          filters={filters}
          onFiltersChange={setFilters}
          filterCount={countActiveFilters(filters)}
          onFilterOpen={() => setFilterOpen(true)}
          onAdd={() => {}}
        />

        {view === 'pipeline' && <MetricsBar deals={filteredDeals} />}

        {view === 'pipeline' && (
          <div className="flex flex-1 overflow-hidden">
            <PipelineView deals={filteredDeals} />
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
      </div>

      <FilterPanel
        open={filterOpen}
        filters={filters}
        onFiltersChange={setFilters}
        onClose={() => setFilterOpen(false)}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  )
}
