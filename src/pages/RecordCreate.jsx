//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import EntityForm from "@/components/shared/EntityForm";
import { recordFormModel } from "@/components/records/RecordForm";
import { useRecordStore } from "@/model/stores/useRMSStore";

//------------------------------------------------------------------
//Helpers
//------------------------------------------------------------------
//helper: generateRecordNumber 
const generateRecordNumber = () => {
  const prefix = 'REC';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

//------------------------------------------------------------------
//RecordCreate
//------------------------------------------------------------------
export default function RecordCreate({ initialformData0=null }) {
    const { record, addRecord, editRecord, fetchRecord, loading } = useRecordStore();
    const navigate = useNavigate();
    const [currentRecordId, setCurrentRecordId] = useState(-1);
    const [initialFormData, setInitialFormData] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    //
    const urlParams = new URLSearchParams(window.location.search);
    const recordId = urlParams.get('id');

    //

    //
    useEffect(() => {
    async function init() {
    const id = recordId ?? -1
    setCurrentRecordId(id)
    if (id !== -1) {
      const fetched = await fetchRecord(id)
      setInitialFormData(fetched)
    }
  }

  init()
}, [recordId])

    //Submit
    const handleSubmit = async (formData) => {
      const isEdit = currentRecordId != -1  //formData?.id

        //Start Record creation
        setIsSubmitting(true);
        const recordData = {
          ...(isEdit ? {
            ...initialFormData,
          } : {
                  //default values
                  "retention_period_months": 94,
                  "file_names": [],
                  "record_number": "REC-FIN-007",
                  "file_urls": [],
                  "version": 1,
                  "checked_out_by": null,
                  "retention_expiry_date": "2033-02-15",
                  "related_records": [],
                  "is_checked_out": false,
                  "status": "Active",
                  "is_sample": true,

                  record_number: generateRecordNumber(),
                  status: 'Draft',
                  version: 1 
                }),
            ...formData,
        };


        console.log("EDIT ==> ",  isEdit, "   ==> ",   recordData)

        //Model
        if(isEdit)
          await editRecord(currentRecordId, recordData);
        else 
          await addRecord(formData);

        //Update the state, Notify and redirect
        setIsSubmitting(false);
        toast.success(`Record ${ isEdit ? 'edited' : 'created' } successfully`);
        navigate(createPageUrl('Records'));
    };

  //Form Schema + initialData
  const initialData = recordFormModel.initializor(initialFormData)
  const formSchema = recordFormModel.schema
    
  //View
  return (
    <div className="space-y-6">
      
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="h-10 w-10">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Create New Record</h1>
          <p className="text-slate-500 mt-1">Add a new record to the system</p>
        </div>
      </div>

      <EntityForm {...{ formSchema, initialData, onSubmit: handleSubmit, isSubmitting }} />

    </div>);
}
//------------------------------------------------------------------