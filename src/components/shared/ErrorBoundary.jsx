//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import React, { Suspense } from "react";
import { useTranslation } from "react-i18next";


//------------------------------------------------------------------
//ErrorBoundary
//------------------------------------------------------------------
export class ErrorBoundary extends React.Component {
  //
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  //
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  //
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  //
  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div className="text-red-500 text-sm">
          Something went wrong.
        </div>
      );
    }

    return this.props.children;
  }
}


//------------------------------------------------------------------
//ErrorMessage
//------------------------------------------------------------------
export const ErrorMessage = ({ message }) => (
  <div className="text-center text-red-500">
    {message}
  </div>
);

//------------------------------------------------------------------
//AsyncSection
//------------------------------------------------------------------
export function AsyncSection({
  fallback,
  storeLoading,
  storeError,
  storeErrMessage,
  renderErrMessage,
  children
}) {

  //
  const { t } = useTranslation();
  const _t = (term, options) => t(`dashboard.${term}`, options)

  if (storeLoading) {
    return fallback;
  }

  if (storeError) {
    return <ErrorMessage message={storeErrMessage} />;
  }

  return (
    <ErrorBoundary fallback={<ErrorMessage message={
      renderErrMessage ? renderErrMessage : _t("something_went_wrong")} />}>
      <Suspense fallback={fallback}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}
//------------------------------------------------------------------
//GenericEntityListRenderer
//------------------------------------------------------------------
// GenericRecordsRenderer.jsx
export const GenericEntityListRenderer = ({
  entities = [],
  EmptyListComponent,
  EntityListComponent,
  EntitiesFooter = () => <p>Footer</p>,
  empty_props = {},
  list_props = () => { }
}) => {

  return (<>
    {entities.length === 0 ?
      <EmptyListComponent {...empty_props} /> :
      <EntityListComponent {...list_props(entities)} />}

    {entities.length > 0 && (<EntitiesFooter />)}
  </>
  )

}

//------------------------------------------------------------------
//GenericEntitiesRenderer
//------------------------------------------------------------------
export const GenericEntitiesRenderer = ({
  section_props,
  entities_props
}) => (
  <AsyncSection {...section_props}>
    <GenericEntityListRenderer {...entities_props} />
  </AsyncSection>
)
//------------------------------------------------------------------