//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { useState, useEffect } from 'react';
import { Upload, X, FileText, Loader2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

//------------------------------------------------------------------
//FormBuilder
//------------------------------------------------------------------
const FormBuilder = ({ schema, formData, onChange }) => {
  return (
    <>
      {Object.entries(schema).map(([name, field]) => (
        <Field
          key={name}
          name={name}
          {...field}
          value={formData[name]}
          onChange={onChange}
          style={{ borderColor: "gray" }}
        />
      ))}
    </>
  );
};

//------------------------------------------------------------------
//Uploader
//------------------------------------------------------------------
const Uploader = ({ value, onChange, placeholder, file_names }) => {
  //
  const [uploading, setUploading] = useState(false);

    //
    const handleFileUpload = async (e) => {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;
  
      setUploading(true);
  
      const { newUrls, newNames } = value
  
      for (const file of files) {
        const { file_url } = null; //TODO get file url from data
        newUrls.push(file_url);
        newNames.push(file.name);
      }
  
      onChange({
        file_urls: newUrls,
        file_names: newNames
      })
      setUploading(false);
    };
  
    //
    const handleRemoveFile = (index) => {
      onChange((prev) => ({
        ...prev,
        file_urls: prev.file_urls.filter((_, i) => i !== index),
        file_names: prev.file_names.filter((_, i) => i !== index)
      }))
    };
  

  //view
  return (<>
  <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Attachments</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-slate-300 transition-colors">
              <input type="file" id="file-upload" multiple onChange={handleFileUpload} className="hidden" />

              <label htmlFor="file-upload" className="cursor-pointer">
                {/* uploading */}
                {uploading ?
                  <Loader2 className="h-10 w-10 mx-auto text-slate-400 animate-spin" /> :
                  <Upload className="h-10 w-10 mx-auto text-slate-400" />
                }
                <p className="mt-2 text-sm text-slate-600">
                  {uploading ? 'Uploading...' : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-slate-400 mt-1">{placeholder}</p>
              </label>
            </div>

            {file_names?.length > 0 &&
            <div className="mt-4 space-y-2">
                {file_names.map((name, index) =>
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-slate-400" />
                      <span className="text-sm text-slate-700 truncate max-w-[200px]">{name}</span>
                    </div>
                    <Button 
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => handleRemoveFile(index)}
                className="h-8 w-8">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
              )}
              </div>
            }
      </div></>    
  )
}

//------------------------------------------------------------------
//Tagger
//------------------------------------------------------------------
const Tagger = ({ value = [], onChange, placeholder }) => {
  //
  const [input, setInput] = useState("");

  //
  const addTag = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const new_tag = input.trim();  //trimmed
    if (!new_tag || value.includes(new_tag)) return;

    onChange([...value, new_tag]);
    setInput("");
  };

  //
  const removeTag = (tag) => {
    onChange(value.filter((t) => t !== tag));
  };

  //view
  return (
    <div>
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addTag}
        placeholder={placeholder}
        className="mt-1.5"
        style={{ borderColor: "gray" }}
      />

      {value.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {value.map((tag) => (
            <Badge key={tag} variant="secondary" className="gap-1">
              {tag}
              <button type="button" onClick={() => removeTag(tag)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
};

//------------------------------------------------------------------
//FIELD_REGISTRY
//------------------------------------------------------------------
const FIELD_REGISTRY = {
  text: ({ name, value, onChange, placeholder, ...props }) => (
    <Input
      id={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
      {...props}
      className="mt-1.5"
    />
  ),

  textarea: ({ name, value, onChange, placeholder, ...props }) => (
    <Textarea
      id={name}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
      {...props}
      className="mt-1.5"
    />
  ),

  select: ({ name, value, onChange, placeholder, options }) => (
    <Select
      value={value}
      onValueChange={(val) => onChange(name, val)}
    >
      <SelectTrigger className="mt-1.5"   style={{ borderColor: "gray" }}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options?.map((opt) => (
          <SelectItem key={opt[0]} value={opt[0]}>{opt[1]}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),

  tagger: ({ value, onChange, placeholder }) => (
    <Tagger
      value={value}
      onChange={(val) => onChange("tags", val)}
      placeholder={placeholder}
    />
  ),

  uploader:  ({ value, onChange, placeholder }) => (
    <Uploader
      value={value}
      onChange={(val) => onChange("upload", val)}
      placeholder={placeholder}
    />
  ),
};

//
const Field = ({ type = "text", label, required, ...props }) => {
  const Component = FIELD_REGISTRY[type];

  if (!Component) return null;

  return (
    <div>
      {label && (<Label>{label} {required && "*"}</Label>)}
      <Component {...props} />
    </div>
  );
};

//------------------------------------------------------------------
//Entity Form
//------------------------------------------------------------------
export default function EntityForm({ formSchema, initialData, onSubmit, isSubmitting }) {
  //
  const [formData, setFormData] = useState(initialData);

  //
  useEffect(() => { setFormData(initialData); }, [initialData]);

  //
  const handleChange = (field, value) => { 
    // if (formSchema[field]?.adapter) { value = formSchema[field].adapter(value); }    
    setFormData((prev) => ({ ...prev, [field]: value }));
   };

  //
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  };

  //
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormBuilder
        schema={formSchema}
        formData={formData}
        onChange={handleChange}
      />

      {/* <Button type="submit">Submit</Button> */}
      <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
        <Button type="submit" disabled={isSubmitting} className="bg-slate-900 hover:bg-slate-800">
          {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update Record' : 'Create Record'}
        </Button>
      </div>
    </form>
  );
}
//------------------------------------------------------------------
