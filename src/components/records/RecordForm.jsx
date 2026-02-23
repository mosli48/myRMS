//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { DEPARTMENTS, CATEGORIES, CONFIDENTIALITY, RETENTION } from "@/model/domain"

//------------------------------------------------------------------
//formSchema Schema. + Initializor
//------------------------------------------------------------------                    
export const recordFormModel = {
  schema: {
    //
    title: {
      type: "text",
      name: "title",
      label: "Title",
      placeholder: "Enter record title",
      required: true,
    },

    //
    description: {
      type: "textarea",
      name: "description",
      label: "Description",
      placeholder: "Enter a detailed description",
      rows: 4,
    },

    //
    department: {
      type: "select",
      name: "department",
      label: "Department",
      placeholder: "Select department",
      required: true,
      options: DEPARTMENTS.map(opt => [opt, opt]),
    },

    //
    category: {
      type: "select",
      name: "category",
      label: "Category",
      placeholder: "Select category",
      required: true,
      options: CATEGORIES.map(opt => [opt, opt]),
    },

    //
    tags: {
      type: "tagger",
      name: "tags",
      label: "Tags",
      placeholder: "Type and press Enter",
    },

    //
    confidentiality: {
      type: "select",
      name: "confidentiality",
      label: "Confidentiality Level",
      placeholder: "Select confidentiality",
      required: true,
      options: CONFIDENTIALITY.map(opt => [opt, opt]),
    },

    //
    retention_period_months: {
      type: "select",
      name: "retention_period_months",
      label: "Retention Period (months)",
      placeholder: "Select retention",
      required: true,
      options: RETENTION,
      //adapter: v => parseInt(v)
    },

    //TODO
    // //uploader
    //   upload: {
    //   type: "uploader",
    //   name: "upload",
    //   //label: "Uploader",
    //   placeholder: "PDF, DOCX, Images up to 10MB",
    //   file_names: []
    // },
  },

  //
  initializor: initialData => ({
    title: initialData?.title || '',
    description: initialData?.description || '',
    department: initialData?.department || 'Operations',
    category: initialData?.category || 'Contract',
    confidentiality: initialData?.confidentiality || 'Internal',
    retention_period_months: initialData?.retention_period_months || "6",
    tags: initialData?.tags || [],
    file_urls: initialData?.file_urls || [],
    file_names: initialData?.file_names || []
  })
}
//------------------------------------------------------------------
