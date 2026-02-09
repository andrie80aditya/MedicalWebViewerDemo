// Copyright (c) 1991-2022 LEAD Technologies, Inc.
/// <reference path="../lib/angular/angular.d.ts" />
app.constant("app.config", {
   urls: {
        medicalViewerUrl: document.location.protocol + "//" + document.location.host + "/MedicalViewer22",
        serviceUrl: "https://pacs.rsham.co.id/MedicalViewerServiceAsp22/api/",
        threeDserviceUrl: "https://pacs.rsham.co.id/MedicalViewerServiceAsp22/api/",
        idpServiceUrl: "https://pacs.rsham.co.id/MedicalViewerIdp22/",
        // Use empty string to disable help button.
        oktaHelpUrl: "https://www.leadtools.com/help/leadtools/v22/dh/medical/to/sign-in-to-the-medical-web-viewer-demo-using-okta.html",
        loginShibbolethHelpUrl: "https://www.leadtools.com/help/leadtools/v22/dh/medical/to/sign-in-to-the-medical-web-viewer-demo-using-shibboleth.html",
        authenticationServiceName: "auth",
        queryLocalServiceName: "query",
        queryPacsServiceName: "pacsquery",
        optionsServiceName: "options",
        objectRetrieveLocalServiceName: "retrieve",
        pacsRetrieveServiceName: "pacsretrieve",
        objectStoreLocalServiceName: "store",
        monitorCalibrationServiceName: "monitorcalibration",
        exportServiceName: "export",
        auditLogServiceName: "audit",
        patientServiceName: "patient",
        patientAccessRightsServiceName: "patientaccessrights",
        templateServiceName: "template",
        autoServiceName: "auto",
        threeDServiceName: "threed"
    },
    copyright: "Copyright (c) 1991-" + new Date().getFullYear() + " LEAD Technologies, Inc. ALL RIGHTS RESERVED.",
    title: "LEADTOOLS Medical Web Viewer",
    defaultUserName: "",
    defaultPassword: "",
    runAsEval: true
});
//# sourceMappingURL=config.js.map
