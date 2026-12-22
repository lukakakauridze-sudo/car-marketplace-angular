AutoMarket — Car Marketplace (Angular SPA)

ავტორი: ლუკა კაკაურიძე

ჯგუფი: BNSEC28-2

დავალება: №04 — Car Marketplace (ავტომობილების ყიდვა-გაყიდვის განცხადებები)

პროექტის აღწერა

AutoMarket არის Angular-ზე შექმნილი Single Page Application (SPA), რომელიც საშუალებას აძლევს მომხმარებელს დაათვალიეროს, მოძებნოს, გაფილტროს და შეადაროს ავტომობილები, დაუკავშირდეს გამყიდველს და მართოს საკუთარი განცხადებები (CRUD).

ძირითადი ფუნქციონალი

ავტომობილების კატალოგი (/cars):

15+ საწყისი ავტომობილის ჩანაწერი

ძიება მარკით, მოდელით და აღწერით

ფილტრაცია მარკით, მინიმალური წლით, მაქსიმალური ფასით და ფავორიტებით

სორტირება ფასით (ზრდადობით/კლებადობით) და წლით

loading, empty და error მდგომარეობების დამუშავება

ავტომობილის დეტალები (/car/:id):

სრული ტექნიკური მახასიათებლები და გარბენის ფორმატირება Custom Pipe-ით (mileageFormat)

გამყიდველთან დაკავშირების ვალიდირებადი Reactive Form (required, email, minLength, pattern)

ავტომობილების შედარება (/compare):

მაქსიმუმ 3 ავტომობილის მახასიათებლების გვერდიგვერდ შედარების ცხრილი

შეზღუდვის ლოგიკა (მაქს. 3 მანქანა) და სიის გასუფთავება

ჩემი განცხადებები (/my-listings — დაცული მარშრუტი):

დაცულია authGuard-ით (დემო ავტორიზაცია /login გვერდზე)

სრული CRUD ფუნქციონალი: განცხადების დამატება, ნახვა, რედაქტირება და წაშლა

მონაცემები ინახება localStorage-ში და Refresh-ის შემდეგ არ იკარგება

ფავორიტები: მანქანების შენახვა localStorage-ში

404 გვერდი (**): არასწორი მისამართების დამუშავება

გამოყენებული ტექნოლოგიები და არქიტექტურა

Framework: Angular (Standalone Components, Zoneless)

Language: TypeScript (მკაცრი ტიპიზაცია Car და Seller ინტერფეისებით)

Styling: SCSS (რესპონსიული დიზაინი Desktop და Mobile ეკრანებისთვის)

State & Async: RxJS (Observable, BehaviorSubject, map, catchError, delay), HttpClient

Forms: Angular Reactive Forms ვალიდაციებით

Routing & Security: Angular Router, Route Parameters (:id), Functional CanActivate Guard

მონაცემების წყარო

საწყისი მონაცემები: ლოკალური JSON ფაილი (assets/cars.json), რომელიც იტვირთება HttpClient-ით.

ავტომობილების ფოტოები: Unsplash (images.unsplash.com).

მომხმარებლის მონაცემები (CRUD, ფავორიტები, შედარება, ავტორიზაცია): ინახება ბრაუზერის localStorage-ში.

გაშვების ინსტრუქცია

დააკლონირეთ რეპოზიტორია:

git clone https://github.com/lukakakauridze-sudo/car-marketplace-angular.git
cd car-marketplace-angular


დააინსტალირეთ დამოკიდებულებები:

npm install


გაუშვით დეველოპმენტ სერვერი:

ng serve


გახსენით ბრაუზერში:

http://localhost:4200/


## Live Demo
https://car-marketplace-angular-1zoa.vercel.app


