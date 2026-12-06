# install angular run time
----------------------------------
npm install -g @angular/cli
-----------------------------------
# added path
-----------------------------------
C:\Users\user\AppData\Roaming\npm
C:\Users\user\AppData\Roaming\npm\node_global
-----------------------------------------------
# check version
-----------------------------------------------
PS C:\work\pdms-fe> ng --version
22.2.1
PS C:\work\pdms-fe> node --version
v24.14.0
------------------------------------------------------
# new a project
------------------------------------------------------
PS C:\work\pdms-fe> ng new PdmsWeb --style=css --ssr=false
-------------------------------------------------------------
# install package
-------------------------------------------------------------
PS C:\work\pdms-fe\PdmsWeb> npm install @lucide/angular --save
PS C:\work\pdms-fe\PdmsWeb> npm install apexcharts ng-apexcharts --save
-------------------------------------------------------------
# create component
-------------------------------------------------------------
PS C:\work\pdms-fe\PdmsWeb\src> ng g c app/pages/Dashboard
PS C:\work\pdms-fe\PdmsWeb\src> ng g c app/pages/Login
------------------------------------------------------------
# create service
------------------------------------------------------------
PS C:\Users\user\work\GracePortal\GraceWeb\src> mkdir services
PS C:\Users\user\work\GracePortal\GraceWeb\src> cd services
PS C:\Users\user\work\GracePortal\GraceWeb\src\services> ng g s DataService
------------------------------------------------------------------------
# run angular
-----------------------------------------------------
PS C:\Users\user\work\GracePortal\GraceWeb> ng serve
http://localhost:4200/
https://grace-angular.com/
-----------------------------------------------------
# build to dist folder
------------------------------------------------------------------
PS C:\Users\user\work\GracePortal\GraceWeb> ng build --configuration production
-----------------------------------------------------
# markdown table
-----------------------------------------------------
Unicode 的 Box Drawing 表格符號

