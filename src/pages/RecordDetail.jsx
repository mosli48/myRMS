//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { format, differenceInDays } from 'date-fns';
import {
  ArrowLeft,
  Edit2,
  Download,
  FileText,
  Calendar,
  Building2,
  Tag,
  Shield,
  Clock,
  User,
  Lock,
  Unlock,
  Archive,
  AlertTriangle,
  Loader2,
  ExternalLink
} from
  'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from
  "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { useRecordStore } from "@/model/stores/useRMSStore";  //model/data
import MapComponent from "@/components/shared/MapComponent"

//------------------------------------------------------------------
//Helpers
//------------------------------------------------------------------
//TitledContainer (shared)
const TitledContainer = ({ title, _s, Actions, children }) => {
  return (
    <div className={_s.sectionTCard} style={{ borderColor: "gray" }}>
      <div className={_s.headerTCard}>
        <h3 className={_s.titleTCard}>{title}</h3>
        {Actions && <Actions />}
      </div>
      <div className={_s.separator} style={{ borderColor: "gray" }} />
      {children}
    </div>
  )
}

//
const IconCatTitle1 = ({ Icon, title, value, _s }) => (
  <div className={_s.sidebarItem}>
    <Icon className="h-5 w-5 text-slate-400" />
    <div>
      <p className={_s.sidebarLabel}>{title}</p>
      <p className={_s.sidebarValue}>{value}</p>
    </div>
  </div>
)


//------------------------------------------------------------------
//Consts
//------------------------------------------------------------------
//STATUS_STYLES
const STATUS_STYLES = {
  'Draft': 'bg-slate-100 text-slate-700 border-slate-200',
  'Active': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Archived': 'bg-blue-50 text-blue-700 border-blue-200',
  'Pending Disposal': 'bg-amber-50 text-amber-700 border-amber-200',
  'Disposed': 'bg-red-50 text-red-700 border-red-200',
  'Legal Hold': 'bg-purple-50 text-purple-700 border-purple-200'
};


//------------------------------------------------------------------
//
//------------------------------------------------------------------
const getDetails = (record) => [
  { Icon: Building2, title: "Department", value: record.department },
  { Icon: Tag, title: "Category", value: record.category },
  { Icon: Shield, title: "Confidentiality", value: record.confidentiality },
  { Icon: Calendar, title: "Created", value: "dfhgkfdhjk" },
  { Icon: User, title: "Created By", value: record.created_by },
  { Icon: FileText, title: "Version", value: 'v' + record.version || 1 },
  { Icon: FileText, title: "Location related", value: record?.location?.latitude + "\n" + record?.location?.longitude || 'Default_location' },
]

//------------------------------------------------------------------
//MapActions
//------------------------------------------------------------------
const MapActions = () => (
  <div className="flex flex-wrap items-center gap-2 ml-14 lg:ml-0">
    {true &&
      <Button variant="outline" onClick={null} style={{ borderColor: "gray" }}>
        <Lock className="h-4 w-4 mr-0" />
      </Button>
    }
    {true &&
      <Button variant="outline" onClick={null} style={{ borderColor: "gray" }}>
        <Archive className="h-4 w-4 mr-0" />
      </Button>
    }
    {true &&
      <Link to={createPageUrl('RecordEdit') + `?id=${1}`}>
        <Button variant="outline" style={{ borderColor: "gray" }}>
          <Edit2 className="h-4 w-4 mr-0" />
        </Button>
      </Link>
    }
  </div>
)

//------------------------------------------------------------------
//Details
//------------------------------------------------------------------
const Details = ({ record, _s }) => {
  return (
    <div className="space-y-4">
      {getDetails(record).map(
        ({ Icon, title, value }, index) =>
          <IconCatTitle1 key={index} {...{ Icon, title, value, _s }} />)}
    </div>
  )
}

//------------------------------------------------------------------
//Retention
//------------------------------------------------------------------
const Retention = ({ record, daysUntilExpiry, _s }) => {
  //
  const getExpiringNotification = () =>
    daysUntilExpiry !== null && daysUntilExpiry <= 90 && daysUntilExpiry >= 0

  //
  const st000 = (size, bgtext = "text", Shape) => cn(
    _s["alert" + Shape],
    daysUntilExpiry <= 7
      ? bgtext + "-red-" + size
      : daysUntilExpiry <= 30
        ? bgtext + "-amber-" + size
        : bgtext + "-blue-" + size
  )

  //
  return (
    <div className="space-y-4">
      <IconCatTitle1 Icon={Clock}
        title="Retention Period"
        value={record.retention_period_months + ' months'}
        _s={_s} />

      {record.retention_expiry_date && (
        <>
          {/* <div className={_s.separator} /> */}
          <IconCatTitle1 Icon={Calendar}
            title="Expiry Date"
            value={format(new Date(record.retention_expiry_date), 'MMM d, yyyy')}
            _s={_s} />

          {!getExpiringNotification() && (
            <div className={st000("50", "bg", "Box")}>
              <AlertTriangle className={st000("500", "text", "Icon")} />
              <div>
                <p className={st000("700", "text", "Text")}>
                  Expiring {daysUntilExpiry === 0 ? 'today' : `in ${daysUntilExpiry} days`}
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

//------------------------------------------------------------------
//Tags
//------------------------------------------------------------------
const Tags = ({ record, _s }) => {
  return (
    <div className={_s.tagsContainer}>
      {record.tags.map((tag) => (
        <Badge key={tag} variant="secondary" className={_s.tagBadge}>
          {tag}
        </Badge>
      ))}
    </div>
  )
}

//------------------------------------------------------------------
//RightSideBar
//------------------------------------------------------------------
const RightSideBar = ({ record, daysUntilExpiry }) => {
  const _s = { ...styles.sidebar, ...styles.default }

  return (
    <div className={_s.sidebar}>
      {
        [
          { title: "Details", Cmp: Details },
          { title: "Retention", Cmp: Retention },
          { title: "Tags", Cmp: Tags },
        ].map(({ title, Cmp }, index) =>
          <TitledContainer key={index} {...{ title: title, _s }}>
            <Cmp {...{ record, daysUntilExpiry, _s }} />
          </TitledContainer>
        )        
      }

          <TitledContainer  title="Security" {...{ title: "Security", _s }}>
            <h1>TODO</h1>
          </TitledContainer>
    </div>
  )
}

//------------------------------------------------------------------
//Styles
//------------------------------------------------------------------
const styles = {
  //Default
  default: {   //separator: "border-t border-slate-200 my-4", 
    separator: "border-t border-grey my-0 mb-3 p-0",
    sectionTCard: "bg-white rounded-xl border border-grey-300 p-6",
    headerTCard: "flex items-center justify-between mb-2",
    titleTCard: "text-lg font-semibold text-slate-900 mb-1"
  },

  //Main
  main: {
    loading: "flex items-center justify-center min-h-[400px]",
    Loader2: "h-8 w-8 animate-spin text-slate-400",

    dempty: "text-center py-16",
    norecord: "text-xl font-semibold text-slate-900",
    empty_msg: "text-slate-500 mt-2",

    wrapper: "space-y-6",

    // Header
    headerContainer: "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4",
    headerLeft: "flex items-start gap-4",
    backButton: "h-10 w-10 flex-shrink-0",
    badgesContainer: "flex flex-wrap items-center gap-2 mb-2",
    title: "text-2xl font-bold text-slate-900",
    subtitle: "text-slate-500 mt-1",

    // Header actions
    headerActions: "flex flex-wrap items-center gap-2 ml-14 lg:ml-0",
    actionButtonIcon: "h-4 w-4 mr-2",

    // Content layout
    contentGrid: "grid grid-cols-1 lg:grid-cols-3 gap-6",
    mainContent: "lg:col-span-2 space-y-6",
    sidebar: "space-y-6",

    // Section card
    sectionCard: "bg-white rounded-xl border border-grey-300 p-6",
    sectionTitle: "text-lg font-semibold text-slate-900 mb-2",
    sectionText: "text-slate-600 whitespace-pre-wrap",

    // Attachments
    attachmentRow: "flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors",
    attachmentName: "text-sm text-slate-700",
    attachmentIcon: "h-5 w-5 text-slate-400",

    // Audit logs
    auditRow: "flex items-start gap-3",
    auditIconWrapper: "w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0",
    auditIcon: "h-4 w-4 text-slate-500",
    auditText: "text-sm text-slate-900",
    auditDetails: "text-slate-500",
    auditTime: "text-xs text-slate-500 mt-0.5",

    // Map
    mapHeader: "flex items-center justify-between mb-2",

    mapTitle: "text-lg font-semibold text-slate-900",

    // Sidebar
    sidebarItem: "flex items-center gap-3",
    sidebarLabel: "text-xs text-slate-500",
    sidebarValue: "text-sm font-medium text-slate-900",

    // Alert boxes
    alertBox: "p-3 rounded-lg flex items-center gap-3",
    alertText: "text-sm font-medium",
    alertIcon: "h-5 w-5",

    // Tags
    tagsContainer: "flex flex-wrap gap-2",
  },

  //Side bar
  sidebar: {
    wrapper: "space-y-6",

    // Header
    headerContainer: "flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4",
    headerLeft: "flex items-start gap-4",
    backButton: "h-10 w-10 flex-shrink-0",
    badgesContainer: "flex flex-wrap items-center gap-2 mb-2",
    title: "text-2xl font-bold text-slate-900",
    subtitle: "text-slate-500 mt-1",

    // Header actions
    headerActions: "flex flex-wrap items-center gap-2 ml-14 lg:ml-0",
    actionButtonIcon: "h-4 w-4 mr-2",

    // Content layout
    contentGrid: "grid grid-cols-1 lg:grid-cols-3 gap-6",
    mainContent: "lg:col-span-2 space-y-6",
    sidebar: "space-y-6",

    // Section card
    sectionCard: "bg-white rounded-xl border border-slate-200 p-6",
    sectionTitle: "text-lg font-semibold text-slate-900 mb-4",
    sectionText: "text-slate-600 whitespace-pre-wrap",

    // Attachments
    attachmentRow: "flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors",
    attachmentName: "text-sm text-slate-700",
    attachmentIcon: "h-5 w-5 text-slate-400",

    // Audit logs
    auditRow: "flex items-start gap-3",
    auditIconWrapper: "w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0",
    auditIcon: "h-4 w-4 text-slate-500",
    auditText: "text-sm text-slate-900",
    auditDetails: "text-slate-500",
    auditTime: "text-xs text-slate-500 mt-0.5",

    // Map
    mapHeader: "flex items-center justify-between mb-4",
    mapTitle: "text-lg font-semibold text-slate-900",

    // Sidebar
    sidebarItem: "flex items-center gap-3",
    sidebarLabel: "text-xs text-slate-500",
    sidebarValue: "text-sm font-medium text-slate-900",
    separator: "border-t border-slate-200 my-4",

    // Alert boxes
    alertBox: "p-3 rounded-lg flex items-center gap-3",
    alertText: "text-sm font-medium",
    alertIcon: "h-5 w-5",

    // Tags
    tagsContainer: "flex flex-wrap gap-2",
    tagBadge: "bg-slate-100",
  }
}

//------------------------------------------------------------------
//MyAlertDialog
//------------------------------------------------------------------
const MyAlertDialog = ({ _s }) => (
  <AlertDialog>
    <AlertDialogTrigger asChild  style={{ borderColor: "gray" }}>
      <Button variant="outline">
        <Archive className={_s.actionButtonIcon} />Archive
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Archive this record?</AlertDialogTitle>
        <AlertDialogDescription>
          This will move the record to archived status. You can restore it later if needed.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction onClick={null
          //() => handleStatusChange('Archived')
        }>
          Archive
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
)

//------------------------------------------------------------------
//Header1
//------------------------------------------------------------------
const Header1 = ({ record, canEdit, handleCheckOut, canChangeStatus }) => {
  const _s = styles.main
  const navigate = useNavigate();
  const handleCheckIn = () => {}

  //
  return (
    <div className={_s.headerContainer}>


      <div className={_s.headerLeft}>
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className={_s.backButton}>
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div>
          <div className={_s.badgesContainer}>
            <Badge variant="outline" className={cn("border", STATUS_STYLES[record.status])}>
              {record.status}
            </Badge>
            {record.is_checked_out && (
              <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                <Lock className="h-3 w-3 mr-1" /> Checked Out by {record.checked_out_by}
              </Badge>
            )}
          </div>
          <h1 className={_s.title}>{record.title}</h1>
          <p className={_s.subtitle}>ID: {record.record_number || record.id}</p>
        </div>
      </div>


      {/* Actions */}
      <div className={_s.headerActions}>
            {
            [
              {
                condition: canEdit && !record.is_checked_out,
                action: handleCheckOut,
                Icon: Lock,
                label: "Check Out"
              },
              {
                condition: record.is_checked_out && record.checked_out_by === user?.email,
                action: handleCheckIn,
                Icon: Lock,
                label: "Check In"
              },
              {
                condition: canEdit,
                action: () => navigate(createPageUrl('RecordCreate') + `?id=${record.id}`),
                Icon: Edit2,
                label: "Edit"
              },            
          ].map(({ Icon, label, action }, index) =>(
              <Button key={index} variant="outline" style={{ borderColor: "gray" }} onClick={action}>
                <Icon className={_s.actionButtonIcon} /> {label}
              </Button>)
            )
            }
                
        {canChangeStatus && record.status === 'Active' && ( <MyAlertDialog _s={_s} />)}
      </div>
    </div>
  )
}

//------------------------------------------------------------------
//AuditLogs
//------------------------------------------------------------------
const AuditLogs = ({ auditLogs, _s }) => {
  return auditLogs.length === 0 ? (
    <p className="text-slate-500 text-sm">No activity recorded yet.</p>
  ) : (
    <div className="space-y-4">
      {auditLogs.map((log0, index) => {
        const log = {
          id: 12,
          user_name: "me",
          user_email: "email01",
          action: "labeling",
          details: "details kdsfkjsdhjkfhkj"
        }

        //
        return (
          <div key={index} className={_s.auditRow}>
            <div className={_s.auditIconWrapper}>
              <User className={_s.auditIcon} />
            </div>
            <div>
              <p className={_s.auditText}>
                <span className="font-medium">{log.user_name || log.user_email}</span> {log.action.toLowerCase()} this record
                {log.details && <span className={_s.auditDetails}> - {log.details}</span>}
              </p>
              <p className={_s.auditTime}>jhgjkdfhk</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

//------------------------------------------------------------------
//Attachments
//------------------------------------------------------------------
const Attachments = ({ attachments = ["dox", "dix"], _s }) => {
  const link1 = "https://www.google.com" //record.file_urls[index]
  
  //
  return (
    <div className="space-y-2">
      {attachments.map((name, index) => (
        <div key={index} className={_s.attachmentRow}>
          <div className="flex items-center gap-3">
            <FileText className={_s.attachmentIcon} />
            <span className={_s.attachmentName}>{name}</span>
          </div>
          <div className="flex items-center gap-2">
            
            <Button variant="ghost" size="sm" onClick={() => window.open(link1, '_blank')}>
              <ExternalLink className="h-4 w-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={() => handleDownload(link1, name)}>
              <Download className="h-4 w-4" />
            </Button>

          </div>
        </div>
      ))}
    </div>
  )
}

//------------------------------------------------------------------
//RecordDetail
//------------------------------------------------------------------
export default function RecordDetail() {
  const _s = { ...styles.main, ...styles.default }

  const { fetchRecord, loading } = useRecordStore();
  const navigate = useNavigate();
  const [currentRecordId, setCurrentRecordId] = useState(-1);
  const [record, setRecord] = useState(null);
  
  //record id from url params
  const urlParams = new URLSearchParams(window.location.search);
  const recordId = urlParams.get('id');

  //
  useEffect(() => {
    async function init() {
      const id = recordId ?? -1
      setCurrentRecordId(id)
      if (id !== -1) {
        const fetched = await fetchRecord(id)
        console.log("Detail: ", fetched)
        setRecord(fetched)
      }
    }

    init()
  }, [recordId])

  //TODO: implement the logic
  const { data: auditLogs = [] } = { data: [1, 2, 3, 4] }
  const handleCheckOut = async () => { }
  const handleCheckIn = async () => { }
  const handleStatusChange = async (newStatus) => { }
  const handleDownload = async (fileUrl, fileName) => { }
  
  //Permissions
  const userRole = 'Admin' //TODO in general case
  const canEdit = true     //TODO
  const canChangeStatus = true //TODO

  //
  const daysUntilExpiry = record?.retention_expiry_date ?
    differenceInDays(new Date(record.retention_expiry_date), new Date()) :
    null;

  //Loading
  if (loading) {
    return (
      <div className={_s.loading}>
        <Loader2 className={_s.Loader2} />
      </div>);
  }

  //Empty
  if (!record) {
    return (
      <div className={_s.dempty}>
        <h2 className={_s.norecord}>Record not found</h2>
        <p className={_s.empty_msg}>The record you're looking for doesn't exist.</p>
        <Button onClick={() => navigate(createPageUrl('Records'))} className="mt-4">
          Back to Records
        </Button>
      </div>);

  }

  //Main view
  return (
    <div className={_s.wrapper}>

      {/* Header */}
      <Header1 {...{ record, canEdit, handleCheckOut, canChangeStatus }} />

      {/* Content */}
      <div className={_s.contentGrid}>

        {/* Main Content */}
        <div className={_s.mainContent}>

          {/* Description */}
          <TitledContainer {...{ title: "Description", _s }}>
            <p className={_s.sectionText}>
              {record.description || 'No description provided.'}
            </p>
          </TitledContainer>

          {/* Attachments record.file_urls */}
          { ( true || record.file_urls?.length > 0 ) && (
            <TitledContainer {...{ title: "Attachments", _s }}>
              <Attachments attachments={record.file_name} _s={_s} />
            </TitledContainer>)}

          {/* Activity Log */}
          <TitledContainer {...{ title: "Activity History", _s }}>
            <AuditLogs auditLogs={auditLogs} _s={_s} />
          </TitledContainer>

          {/* Location Map */}
         { record.location &&  <TitledContainer {...{ title: "Location Mapping", _s, Actions: () => <MapActions /> }}>
            <MapComponent location={record.location} tags={record.tags} />
          </TitledContainer> }
        </div>

        {/* Sidebar */}
        <RightSideBar {...{ record, daysUntilExpiry }} />
      </div>

    </div>
  )
}
//------------------------------------------------------------------