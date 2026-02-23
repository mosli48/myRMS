//------------------------------------------------------------------
//
//------------------------------------------------------------------
import React from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue } from
"@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger } from
"@/components/ui/sheet";
import { DEPARTMENTS, CATEGORIES, CONFIDENTIALITY, STATUSES } from "@/model/domain"


//------------------------------------------------------------------
//
//------------------------------------------------------------------
export default function RecordFilters({ filters, onFiltersChange }) {
  const { search, department, category, status, confidentiality } = filters;

  const activeFiltersCount = [department, category, status, confidentiality].filter((f) => f && f !== 'all').length;

  const clearFilters = () => {
    onFiltersChange({
      search: '',
      department: 'all',
      category: 'all',
      status: 'all',
      confidentiality: 'all'
    });
  };

  const FilterSelects = () =>
  <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Department</label>
        <Select value={department} onValueChange={(v) => onFiltersChange({ ...filters, department: v })}>
          <SelectTrigger >
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent >
            <SelectItem value="all">All Departments</SelectItem>
            {DEPARTMENTS.map((d) =>
          <SelectItem key={d} value={d}>{d}</SelectItem>
          )}
          </SelectContent>
        </Select>
      </div>

      <div >
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Category</label>
        <Select value={category} onValueChange={(v) => onFiltersChange({ ...filters, category: v })}>
          <SelectTrigger >
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent >
            <SelectItem value="all">All Categories</SelectItem>
            {CATEGORIES.map((c) =>
          <SelectItem key={c} value={c}>{c}</SelectItem>
          )}
          </SelectContent>
        </Select>
      </div>

      <div >
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Status</label>
        <Select value={status} onValueChange={(v) => onFiltersChange({ ...filters, status: v })}>
          <SelectTrigger >
            <SelectValue placeholder="All Statuses" />
          </SelectTrigger>
          <SelectContent >
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUSES.map((s) =>
          <SelectItem key={s} value={s}>{s}</SelectItem>
          )}
          </SelectContent>
        </Select>
      </div>

      <div >
        <label className="text-sm font-medium text-slate-700 mb-1.5 block">Confidentiality</label>
        <Select value={confidentiality} onValueChange={(v) => onFiltersChange({ ...filters, confidentiality: v })}>
          <SelectTrigger >
            <SelectValue placeholder="All Levels" />
          </SelectTrigger>
          <SelectContent >
            <SelectItem value="all">All Levels</SelectItem>
            {CONFIDENTIALITY.map((c) =>
          <SelectItem key={c} value={c}>{c}</SelectItem>
          )}
          </SelectContent>
        </Select>
      </div>
    </div>;


  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
          placeholder="Search records..."
          value={search}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          className="pl-10 bg-white border-slate-200"  style={{ borderColor: "gray" }}/>

        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:flex items-center gap-2">
          <Select value={department} onValueChange={(v) => onFiltersChange({ ...filters, department: v })}>
            <SelectTrigger className="w-40 bg-white"  style={{ borderColor: "gray" }}>
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {DEPARTMENTS.map((d) =>
              <SelectItem key={d} value={d}>{d}</SelectItem>
              )}
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={(v) => onFiltersChange({ ...filters, status: v })}>
            <SelectTrigger className="w-36 bg-white"  style={{ borderColor: "gray" }}>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent >
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUSES.map((s) =>
              <SelectItem key={s} value={s}>{s}</SelectItem>
              )}
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={(v) => onFiltersChange({ ...filters, category: v })} >
            <SelectTrigger className="w-40 bg-white"  style={{ borderColor: "gray" }}>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent >
              <SelectItem value="all">All Categories</SelectItem>
              {CATEGORIES.map((c) =>
              <SelectItem key={c} value={c}>{c}</SelectItem>
              )}
            </SelectContent>
          </Select>

          {activeFiltersCount > 0 &&
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-slate-500">
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          }
        </div>

        {/* Mobile Filter Button */}
        <Sheet >
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden relative">
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {activeFiltersCount > 0 &&
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-slate-900 text-white">
                  {activeFiltersCount}
                </Badge>
              }
            </Button>
          </SheetTrigger>
          <SheetContent >
            <SheetHeader >
              <SheetTitle >Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterSelects />
              {activeFiltersCount > 0 &&
              <Button variant="outline" className="w-full mt-4" onClick={clearFilters}>
                  Clear All Filters
                </Button>
              }
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>);
}
//------------------------------------------------------------------