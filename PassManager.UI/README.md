# PassManager UI

PassManager UI, PassManager API ile iletişim kurarak kullanıcıların şifrelerini yönetmelerini sağlayan Angular tabanlı bir arayüzdür.

## Teknoloji Yığını

* **Frontend:** Angular
* **Stil:** CSS
* **Paket Yöneticisi:** npm

## Özellikler

* Kullanıcı dostu arayüz ile şifre yönetimi.
* Giriş yapma ve kayıt olma formları.
* Şifrelerin grup bazlı görüntülenmesi.
* Güçlü şifre oluşturma aracı.
* Dark/Light tema desteği (varsa).
* API ile asenkron iletişim.

## Kurulum

Projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları takip edin.

### Ön Gereksinimler

* [Node.js](https://nodejs.org/) (npm ile birlikte gelir)
* [@angular/cli](https://angular.io/cli)
    ```bash
    npm install -g @angular/cli
    ```

### Adımlar

1.  **Bağımlılıkları Yükleyin:**
    Proje dizinindeyken tüm bağımlılıkları yüklemek için aşağıdaki komutu çalıştırın.
    ```bash
    npm install
    ```

2.  **Backend API'yi Başlatın:**
    Bu projenin çalışması için backend API'nin çalışır durumda olması gerekir. Lütfen API projesini `https://localhost:5001` adresinde çalıştırdığınızdan emin olun.

3.  **Projeyi Çalıştırın:**
    ```bash
    ng serve
    ```
    Tarayıcınızda `http://localhost:4200` adresini açarak uygulamaya erişebilirsiniz.

## Kullanım

* **Giriş Sayfası:** Uygulamayı başlattığınızda giriş sayfasına yönlendirilirsiniz.
* **Kayıt Sayfası:** Yeni bir hesap oluşturmak için kayıt sayfasına geçiş yapabilirsiniz.
* **Gruplama Sayfası:** Şifrelerinizin gruplarını (kategorilerini) oluşturabilir, düzenleyebilir ve silebilirsiniz.
* **Şifreler Sayfası:** Giriş yaptıktan sonra, şifrelerinizi ve gruplarınızı yönetebileceğiniz sayfaya erişebilirsiniz.
* **Profil Sayfası:** Hesap bilgilerinizi görebilir, e-posta adresini ve şifrenizi güncelleyebilirsiniz. Aynı zaman da kullanıcıyı kalıcı olarak silebilirsiniz.

### Youtube Linki
 * https://youtu.be/nw6WXlbYEQ0