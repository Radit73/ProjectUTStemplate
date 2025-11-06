import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  id: {
    translation: {
      app: {
        sidebar: {
          title: "Template Catatan",
          dropdownLabel: "Komponen Dropdown",
          openAria: "Buka menu navigasi",
          closeAria: "Tutup menu",
          navAria: "Navigasi utama",
          dashboard: {
            label: "Dashboard",
            description: "Pantau catatan tanpa tenggat yang dibagikan seluruh pengguna.",
          },
          home: {
            label: "Beranda",
            description: "Akses autentikasi, catatan pribadi, dan posting catatan baru.",
          },
          profile: {
            label: "Profile",
            description: "Lihat statistik posting Catatan pribadi Anda.",
          },
          setting: {
            label: "Setting",
            description: "Kelola bahasa antarmuka dan preferensi akun Catatan.",
          },
          faq: {
            label: "FAQ",
            description: "Petunjuk dan pertanyaan umum seputar Catatan.",
            emptyState: "Konten FAQ belum tersedia.",
          },
        },
        components: {
          button: {
            label: "Button",
            description: "Kumpulan variasi button dengan styling lokal untuk digunakan ulang.",
          },
          font: {
            label: "Font",
            description: "Referensi styling font yang bisa diterapkan di halaman lain.",
          },
          color: {
            label: "Color Picker",
            description: "Eksplorasi dan simpan kombinasi warna dengan kode HEX.",
          },
          loading: {
            label: "Loading",
            description: "Koleksi loader animatif untuk transisi konten dan progres.",
          },
          chart: {
            label: "Chart",
            description: "Gaya chart kustom untuk menyajikan data secara visual.",
          },
          alert: {
            label: "Alert & Notif",
            description: "Preset toast dan alert untuk notifikasi Catatan.",
          },
          layout: {
            label: "Layout",
            description: "Template header, section utama, dan footer yang siap pakai.",
          },
          input: {
            label: "Input",
            description: "Preset form Catatan untuk input tugas, prioritas, dan pengingat.",
          },
          table: {
            label: "Table",
            description: "Variasi tabel untuk daftar tugas, tim, dan jadwal Catatan.",
          },
          stepperTabs: {
            label: "Stepper & Tabs",
            description: "Preset stepper dan tabs untuk alur Catatan yang terstruktur.",
          },
          icon: {
            label: "Icon",
            description: "Kumpulan emoji siap pakai untuk status Catatan.",
          },
        },
        emptyStateDefault: "Tidak ada konten untuk halaman ini. Mulai tambahkan informasi sesuai kebutuhan Anda.",
        scrollTopAria: "Kembali ke atas",
      },
      settings: {
        placeholder: "Memuat preferensi pengguna...",
        title: "Pengaturan Catatan",
        description: "Kelola preferensi akun Anda agar pengalaman Catatan tetap nyaman.",
        feedback: "Bahasa diperbarui ke {{language}}.",
        language: {
          title: "Bahasa Antarmuka",
          description: "Pilih bahasa yang digunakan pada menu, judul, dan notifikasi Catatan.",
          swapAria: "Ganti bahasa antarmuka",
          note: "Bahasa akan diterapkan pada sesi berikutnya dan dipakai untuk menu utama, notifikasi, serta judul halaman.",
        },
        languageNames: {
          id: "Bahasa Indonesia",
          en: "English",
        },
        languageOptions: {
          id: "Indonesia",
          en: "English",
        },
        guestInfo: {
          title: "Sinkronisasi Akun",
          body: "Masuk untuk menyimpan preferensi bahasa dan tema ke akun Catatan Anda.",
          note: "Saat belum masuk, pilihan bahasa hanya berlaku di sesi ini. Buka tab <strong>Login / Register</strong> untuk menyimpannya permanen.",
        },
      },
      dashboard: {
        unknownDate: "Tidak diketahui",
        actions: {
          deleteTodoConfirm: 'Hapus catatan "{{title}}" dari daftar tanpa tenggat?',
          deleteUserConfirm: 'Hapus akun "{{name}}" ({{email}}) beserta seluruh catatannya?',
          deleteUserSelf: "Tidak dapat menghapus akun admin yang sedang aktif.",
        },
        hero: {
          eyebrow: "Catatan Tanpa Tenggat",
          title: "Pusatkan insight ringan untuk seluruh tim Catatan",
          description: "Semua catatan yang tidak memiliki tenggat waktu tersedia di satu tempat. Gunakan ruangan ini untuk ide spontan, dokumentasi singkat, dan update progres yang bisa diakses siapa pun.",
          actions: {
            explore: "Eksplor Catatan",
            share: "Bagikan ke Tim",
          },
          recap: {
            title: "Rekap Hari Ini",
            metrics: {
              contributors: "Kontributor Aktif",
              completed: "Selesai",
              active: "Dalam progres",
            },
          },
        },
        gallery: {
          title: "Galeri Catatan Bebas Tenggat",
          description: {
            guest: "Masuk terlebih dahulu untuk melihat catatan tanpa tenggat dari seluruh pengguna.",
            populated: "Menampilkan {{count}} catatan tanpa tenggat dari seluruh pengguna Catatan.",
            empty: "Belum ada catatan tanpa tenggat. Tambahkan ide baru melalui halaman Beranda.",
          },
          guestToast: {
            title: "Masuk untuk melihat catatan",
            message: "Login melalui tab Beranda agar daftar catatan tanpa tenggat muncul.",
          },
          loading: "Memuat catatan tanpa tenggat ...",
          emptyState: {
            title: "Area ini masih kosong.",
            message: "Mulai dokumentasi ringan atau bagikan highlight sprint tanpa batas waktu.",
          },
          noDescription: "Tidak ada deskripsi tambahan.",
          badgeNew: "Terbaru",
          delete: "Hapus Catatan",
        },
        status: {
          labels: {
            completed: "Selesai",
            in_progress: "Sedang dikerjakan",
            pending: "Menunggu",
            overdue: "Terlambat",
          },
        },
        admin: {
          title: "Manajemen Akun Pengguna",
          description: "Admin dapat memantau akun yang aktif dan menghapus pengguna beserta catatan tanpa tenggat mereka.",
          empty: {
            title: "Tidak ada akun lain.",
            message: "Tambahkan pengguna baru untuk mulai berkolaborasi di Catatan.",
          },
          role: {
            admin: "Admin",
            user: "User",
          },
          joined: "Bergabung {{date}}",
          delete: "Hapus Akun",
          deleteDisabledTooltip: "Tidak dapat menghapus akun admin yang sedang aktif.",
        },
      },
      profile: {
        loading: "Memuat data profil...",
        notLoggedIn: {
          heading: "Profil Pengguna",
          description: "Masuk ke akun Catatan terlebih dahulu untuk melihat statistik pribadi Anda.",
          status: "Belum masuk",
          messageBefore: "Buka tab",
          linkLabel: "Login / Register",
          messageAfter: "di halaman Beranda untuk autentikasi, lalu kembali ke sini.",
        },
        hero: {
          label: "Profil Pengguna",
          title: "Profil {{name}}",
          description: "Rekap catatan yang Anda posting sepanjang tahun {{year}}. Statistik diperbarui secara real-time dari database Catatan.",
        },
        meta: {
          role: "Peran",
          email: "Email",
          roles: {
            admin: "Admin",
            user: "User",
          },
        },
        cards: {
          total: {
            title: "Total Catatan",
            description: "Catatan yang Anda posting selama {{year}}",
          },
          withDue: {
            title: "Dengan Tenggat",
            description: "TodoList dengan target tanggal selesai",
          },
          withoutDue: {
            title: "Tanpa Tenggat",
            description: "Catatan biasa tanpa tenggat waktu",
          },
        },
        chart: {
          title: "Distribusi Catatan per Bulan",
          subtitle: "Tinjauan aktivitas posting selama {{year}}",
          total: "Total {{count}} catatan | {{year}}",
          aria: "Catatan per bulan tahun {{year}}",
        },
        status: {
          title: "Status Catatan",
          description: "Perbandingan status pengerjaan TodoList Catatan yang Anda miliki.",
          empty: "Belum ada catatan yang tercatat.",
          labels: {
            completed: "Selesai",
            in_progress: "Sedang dikerjakan",
            pending: "Menunggu",
            overdue: "Terlambat",
          },
        },
        months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
      },
      faq: {
        heading: "FAQ & Bantuan",
        description: "Satu rangkaian tanya jawab serta petunjuk singkat agar tim dapat memanfaatkan Catatan Workspace secara optimal.",
        sections: [
          {
            title: "Petunjuk Penggunaan",
            description: "Langkah cepat yang wajib dipahami sebelum tim mulai mencatat.",
            variantClass: "collapse-sample collapse-outline",
            items: [
              {
                heading: "Bagaimana langkah awal menggunakan Catatan Workspace?",
                meta: "Petunjuk",
                body: "Mulai dari halaman Beranda, login atau registrasi terlebih dahulu, kemudian pilih tab Personal untuk melihat daftar catatan pribadi.",
                points: [
                  "Gunakan tab \"Login / Register\" untuk autentikasi akun.",
                  "Setelah masuk, klik tombol \"Tambah Catatan\" dan lengkapi kolom yang disediakan.",
                ],
                defaultOpen: true,
              },
              {
                heading: "Apa yang perlu diisi saat membuat catatan baru?",
                meta: "Petunjuk",
                body: "Sediakan judul singkat, deskripsi, dan tanggal tenggat bila diperlukan. Field tenggat bisa dikosongkan untuk catatan bebas.",
                points: [
                  "Judul memudahkan pencarian di Dashboard.",
                  "Tenggat opsional - tanpa tanggal akan muncul sebagai catatan bebas tenggat.",
                ],
              },
              {
                heading: "Bagaimana cara membagikan catatan penting ke tim?",
                meta: "Petunjuk",
                body: "Gunakan tombol aksi \"Bagikan ke Tim\" pada halaman Dashboard atau Profil untuk menyalin tautan ringkasan catatan.",
                points: [
                  "Pastikan catatan sudah tersimpan sebelum dibagikan.",
                  "Gunakan badge status (Terbaru, Overdue) agar tim cepat memahami konteks.",
                ],
              },
            ],
          },
          {
            title: "Pertanyaan Umum",
            description: "Jawaban singkat soal fitur utama di website Catatan.",
            variantClass: "collapse-sample collapse-ghost",
            items: [
              {
                heading: "Apa perbedaan catatan bertenggat dan tanpa tenggat?",
                meta: "Pertanyaan",
                body: "Catatan bertenggat muncul pada daftar prioritas dengan tanggal jatuh tempo, sedangkan tanpa tenggat tampil di Galeri Catatan Bebas Tenggat.",
                points: [
                  "Catatan bertenggat cocok untuk tugas kritis sprint.",
                  "Catatan bebas tenggat ideal untuk ide, dokumentasi, atau diskusi bebas.",
                ],
              },
              {
                heading: "Di mana saya melihat progres pribadi?",
                meta: "Pertanyaan",
                body: "Masuk ke halaman Profil untuk memeriksa grafik \"Distribusi Catatan per Bulan\" dan status pengerjaan terbaru.",
                points: [
                  "Grafik memvisualkan jumlah catatan per bulan secara real-time.",
                  "Ringkasan status membantu memantau catatan selesai dan dalam progres.",
                ],
              },
              {
                heading: "Bagaimana mengontrol notifikasi dan alert?",
                meta: "Pertanyaan",
                body: "Panel Alert & Notif menyediakan preset toast, alert, dan badge. Pilih varian yang sesuai lalu gunakan kelasnya di komponen Anda.",
                points: [
                  "Toast cocok untuk notifikasi cepat (login, update data).",
                  "Alert dipakai untuk pesan penting dengan aksi lanjutan.",
                ],
              },
            ],
          },
          {
            title: "Kustomisasi & Komponen",
            description: "Referensi untuk menyesuaikan tampilan sesuai guideline Catatan.",
            variantClass: "collapse-sample collapse-glow",
            items: [
              {
                heading: "Di mana menemukan daftar kelas siap pakai?",
                meta: "Petunjuk",
                body: "Buka menu Showcase di sidebar untuk melihat koleksi Button, Layout, dan Alert lengkap dengan kelas CSS siap pakai.",
                points: [
                  "Salin kelas dari label kode di tiap kartu komponen.",
                  "Gunakan kombinasi alert-card, badge-sample, dan btn-sample untuk konsistensi UI.",
                ],
              },
              {
                heading: "Bisakah saya menambahkan gaya lokal pada halaman tertentu?",
                meta: "Pertanyaan",
                body: "Ya. Suntikkan tag <style> lokal di komponen halaman jika ingin men-scope gaya tanpa memodifikasi styles.css global, seperti yang dilakukan pada halaman Dashboard dan Profil.",
                points: [
                  "Selalu tambahkan kelas scope khusus, contoh: .dashboard-gallery-scope.",
                  "Pastikan gaya lokal tetap menggunakan font, warna, dan radius sesuai guideline.",
                ],
              },
              {
                heading: "Bagaimana cara mengatur ulang data demo?",
                meta: "Pertanyaan",
                body: "Gunakan `useDatabaseStore().reset()` dari tab pengembangan atau hapus data lokal storage di browser untuk memulai ulang workspace.",
                points: [
                  "Setelah reset, jalankan kembali inisialisasi melalui halaman Dashboard atau Profil.",
                  "Backup data penting Anda sebelum melakukan reset permanen.",
                ],
              },
            ],
          },
        ],
      },
      home: {
        heading: "Beranda Catatan",
        description: "Akses cepat untuk masuk, memonitor catatan pribadi, dan menambahkan TodoList baru.",
        tabs: {
          auth: "Login / Register",
          personal: "Catatan Saya",
          create: "Tambah Catatan",
        },
        notifications: {
          loginRequired: "Silakan login terlebih dahulu.",
          titleRequired: "Judul catatan wajib diisi.",
          createSuccess: "Catatan berhasil ditambahkan.",
        },
        auth: {
          loginTab: "Masuk",
          registerTab: "Daftar",
          loginTitle: "Masuk",
          loginSubtitle: "Gunakan akun Catatan Anda",
          registerTitle: "Daftar",
          registerSubtitle: "Buat ruang Catatan baru dan ajak tim Anda.",
          loggedIn: "Anda sudah masuk sebagai",
          logout: "Keluar",
          rememberMe: "Ingat saya",
          forgotPassword: "Lupa password?",
          loginButton: "Masuk",
          registerButton: "Daftar",
          fields: {
            emailLabel: "Email",
            emailPlaceholder: "nama@catatan.com",
            passwordLabel: "Password",
            teamLabel: "Nama tim / workspace",
          },
        },
        personal: {
          heading: "Catatan Saya",
          description: "Statistik ringkas catatan milik {{name}}",
          guestName: "pengguna belum masuk",
          loginPrompt: "Silakan login melalui tab Login / Register untuk melihat catatan pribadi.",
          noStats: "Belum ada catatan.",
          loading: "Memuat data...",
          noTodos: "Belum ada catatan yang dibuat.",
        },
        status: {
          completed: "Selesai",
          in_progress: "Sedang dikerjakan",
          pending: "Menunggu",
          overdue: "Terlambat",
        },
        todo: {
          createdLabel: "Dibuat",
          dueLabel: "Tenggat",
          noDue: "Tidak ditentukan",
        },
        create: {
          heading: "Tambah Catatan / TodoList",
          description: "Lengkapi form berikut untuk menambahkan catatan baru ke ruang Catatan.",
          titleLabel: "Judul catatan",
          titlePlaceholder: "Rencanakan sprint baru",
          descriptionLabel: "Deskripsi / catatan tambahan",
          dueLabel: "Tenggat (opsional)",
          submitButton: "Posting Catatan",
        },
        alerts: {
          loginTitle: "Silakan login",
          loginMessage: "Masuk terlebih dahulu sebelum memposting catatan baru.",
        },
      },
      appTitle: "Catatan",
      appDescription: "",
      app: {
        scrollTopAria: "Kembali ke atas",
      },
    },
  },
  en: {
    translation: {
      app: {
        sidebar: {
          title: "Diary Template",
          dropdownLabel: "Component Dropdown",
          openAria: "Open navigation menu",
          closeAria: "Close menu",
          navAria: "Main navigation",
          dashboard: {
            label: "Dashboard",
            description: "Monitor notes without deadlines shared across all users.",
          },
          home: {
            label: "Home",
            description: "Access authentication, personal notes, and post new todos.",
          },
          profile: {
            label: "Profile",
            description: "Review your personal Catatan posting statistics.",
          },
          setting: {
            label: "Settings",
            description: "Manage interface language and Catatan account preferences.",
          },
          faq: {
            label: "FAQ",
            description: "Guides and common questions about Catatan.",
            emptyState: "FAQ content is not available yet.",
          },
        },
        components: {
          button: {
            label: "Button",
            description: "A collection of reusable locally-styled buttons.",
          },
          font: {
            label: "Typography",
            description: "Typography references you can apply across other pages.",
          },
          color: {
            label: "Color Picker",
            description: "Explore and save colour combinations with HEX codes.",
          },
          loading: {
            label: "Loading",
            description: "Animated loaders for transitions and progress states.",
          },
          chart: {
            label: "Charts",
            description: "Custom chart styles to present data visually.",
          },
          alert: {
            label: "Alerts & Notices",
            description: "Toast and alert presets for Catatan notifications.",
          },
          layout: {
            label: "Layout",
            description: "Ready-to-use headers, main sections, and footers.",
          },
          input: {
            label: "Inputs",
            description: "Form presets for capturing tasks, priorities, and reminders.",
          },
          table: {
            label: "Tables",
            description: "Table variations for task lists, teams, and schedules.",
          },
          stepperTabs: {
            label: "Steppers & Tabs",
            description: "Stepper and tab presets to structure Catatan flows.",
          },
          icon: {
            label: "Icons",
            description: "Emoji sets ready to indicate Catatan statuses.",
          },
        },
        emptyStateDefault: "There is no content for this page yet. Start adding information as needed.",
      },
      settings: {
        placeholder: "Loading user preferences...",
        title: "Catatan Settings",
        description: "Adjust account preferences for a comfortable Catatan experience.",
        feedback: "Language changed to {{language}}.",
        language: {
          title: "Interface Language",
          description: "Choose the language used across menus, headings, and notifications.",
          swapAria: "Switch interface language",
          note: "The language will apply in the next session and is used for menus, notifications, and page titles.",
        },
        languageNames: {
          id: "Indonesian",
          en: "English",
        },
        languageOptions: {
          id: "Indonesian",
          en: "English",
        },
        guestInfo: {
          title: "Account Sync",
          body: "Sign in to store your language and theme preferences with your Catatan account.",
          note: "While signed out, the selected language only applies to this session. Open the <strong>Login / Register</strong> tab to keep it permanently.",
        },
      },
      dashboard: {
        unknownDate: "Unknown",
        actions: {
          deleteTodoConfirm: 'Delete note "{{title}}" from the no deadline list?',
          deleteUserConfirm: 'Delete account "{{name}}" ({{email}}) along with all of its notes?',
          deleteUserSelf: "You cannot delete the active admin account.",
        },
        hero: {
          eyebrow: "No Deadline Notes",
          title: "Centralise light insights for the entire Catatan team",
          description: "All notes without due dates live in one place. Use this space for spontaneous ideas, quick documentation, and progress updates accessible to everyone.",
          actions: {
            explore: "Explore Notes",
            share: "Share with Team",
          },
          recap: {
            title: "Today’s Recap",
            metrics: {
              contributors: "Active Contributors",
              completed: "Completed",
              active: "In progress",
            },
          },
        },
        gallery: {
          title: "No Deadline Notes Gallery",
          description: {
            guest: "Sign in first to view no deadline notes from all users.",
            populated: "Showing {{count}} no deadline notes across Catatan.",
            empty: "There are no no-deadline notes yet. Add a new idea from the Home page.",
          },
          guestToast: {
            title: "Sign in to view notes",
            message: "Use the Home tab to sign in so the no deadline notes appear.",
          },
          loading: "Loading no deadline notes...",
          emptyState: {
            title: "Nothing here yet.",
            message: "Start lightweight documentation or share sprint highlights without a deadline.",
          },
          noDescription: "No additional description.",
          badgeNew: "Newest",
          delete: "Delete Note",
        },
        status: {
          labels: {
            completed: "Completed",
            in_progress: "In progress",
            pending: "Pending",
            overdue: "Overdue",
          },
        },
        admin: {
          title: "User Account Management",
          description: "Admins can monitor active accounts and delete users along with their no deadline notes.",
          empty: {
            title: "No other accounts.",
            message: "Add a new user to start collaborating in Catatan.",
          },
          role: {
            admin: "Admin",
            user: "User",
          },
          joined: "Joined {{date}}",
          delete: "Delete Account",
          deleteDisabledTooltip: "You cannot delete the currently active admin account.",
        },
      },
      profile: {
        loading: "Loading profile data...",
        notLoggedIn: {
          heading: "User Profile",
          description: "Sign in to your Catatan account to view personal statistics.",
          status: "Not signed in",
          messageBefore: "Open the",
          linkLabel: "Login / Register",
          messageAfter: "tab on Home to authenticate, then return here.",
        },
        hero: {
          label: "User Profile",
          title: "{{name}}'s Profile",
          description: "Summary of notes you posted throughout {{year}}. Statistics update in real time from the Catatan database.",
        },
        meta: {
          role: "Role",
          email: "Email",
          roles: {
            admin: "Admin",
            user: "User",
          },
        },
        cards: {
          total: {
            title: "Total Notes",
            description: "Notes you posted during {{year}}",
          },
          withDue: {
            title: "With Due Date",
            description: "Todos that include a target completion date",
          },
          withoutDue: {
            title: "No Due Date",
            description: "Regular notes without deadlines",
          },
        },
        chart: {
          title: "Notes per Month",
          subtitle: "Activity overview for {{year}}",
          total: "Total {{count}} notes | {{year}}",
          aria: "Notes per month in {{year}}",
        },
        status: {
          title: "Note Status",
          description: "Comparison of your Catatan todo statuses.",
          empty: "No notes recorded yet.",
          labels: {
            completed: "Completed",
            in_progress: "In progress",
            pending: "Pending",
            overdue: "Overdue",
          },
        },
        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      },
      faq: {
        heading: "FAQ & Guides",
        description: "A collection of quick instructions and common questions so your team can get the most out of Catatan Workspace.",
        sections: [
          {
            title: "Getting Started",
            description: "Essential steps to understand before the team begins noting tasks.",
            variantClass: "collapse-sample collapse-outline",
            items: [
              {
                heading: "What are the first steps to use Catatan Workspace?",
                meta: "Guide",
                body: "Start from the Home page, sign in or register first, then open the Personal tab to review your private notes.",
                points: [
                  "Use the \"Login / Register\" tab to authenticate your account.",
                  "After signing in, click the \"Add Note\" button and complete the available fields.",
                ],
                defaultOpen: true,
              },
              {
                heading: "What should I fill in when creating a new note?",
                meta: "Guide",
                body: "Provide a short title, description, and due date if needed. Leave the due date empty for free-form notes.",
                points: [
                  "A clear title helps searching on the Dashboard.",
                  "The due field is optional - without a date the note appears in the no-deadline gallery.",
                ],
              },
              {
                heading: "How do I share important notes with the team?",
                meta: "Guide",
                body: "Use the \"Share to Team\" action button on the Dashboard or Profile page to copy a summary link.",
                points: [
                  "Make sure the note is saved before sharing it.",
                  "Add status badges (Newest, Overdue) so teammates grasp the context quickly.",
                ],
              },
            ],
          },
          {
            title: "Common Questions",
            description: "Short answers about the key features inside Catatan.",
            variantClass: "collapse-sample collapse-ghost",
            items: [
              {
                heading: "What is the difference between due and no-due notes?",
                meta: "Question",
                body: "Notes with a due date appear in the priority list, while no-deadline notes show up in the No Deadline Gallery.",
                points: [
                  "Due notes are perfect for critical sprint tasks.",
                  "No-deadline notes are great for ideas, documentation, or open discussions.",
                ],
              },
              {
                heading: "Where can I check my personal progress?",
                meta: "Question",
                body: "Open the Profile page to review the \"Notes per Month\" chart and the latest completion breakdown.",
                points: [
                  "The chart visualises monthly totals in real time.",
                  "Status highlights help track completed and in-progress notes.",
                ],
              },
              {
                heading: "How do I manage alerts and notifications?",
                meta: "Question",
                body: "The Alert & Notif panel offers preset toasts, alerts, and badges. Pick the variant you need and reuse its CSS classes.",
                points: [
                  "Toasts are great for quick feedback (sign in, data updates).",
                  "Alerts should handle important messages that include follow-up actions.",
                ],
              },
            ],
          },
          {
            title: "Customization & Components",
            description: "References to adapt the interface while following Catatan guidelines.",
            variantClass: "collapse-sample collapse-glow",
            items: [
              {
                heading: "Where can I find ready-to-use class names?",
                meta: "Guide",
                body: "Open the Showcase menu in the sidebar to review Button, Layout, and Alert collections complete with CSS classes.",
                points: [
                  "Copy class names from the code labels on each component card.",
                  "Combine alert-card, badge-sample, and btn-sample classes for a consistent UI.",
                ],
              },
              {
                heading: "Can I add local styling to a specific page?",
                meta: "Question",
                body: "Yes. Inject a local <style> tag inside the page component if you need scoped rules, similar to the Dashboard and Profile pages.",
                points: [
                  "Always add a unique scope class, for example: .dashboard-gallery-scope.",
                  "Ensure local styles still follow the colour, font, and radius guidelines.",
                ],
              },
              {
                heading: "How do I reset the demo data?",
                meta: "Question",
                body: "Call `useDatabaseStore().reset()` from the developer tab or clear the browser's local storage to restart the workspace.",
                points: [
                  "After resetting, re-initialise the data via the Dashboard or Profile page.",
                  "Back up any important data before performing a permanent reset.",
                ],
              },
            ],
          },
        ],
      },
      home: {
        heading: "Catatan Home",
        description: "Quick access to sign in, monitor personal notes, and add new todos.",
        tabs: {
          auth: "Login / Register",
          personal: "My Notes",
          create: "Add Note",
        },
        notifications: {
          loginRequired: "Please sign in first.",
          titleRequired: "Note title is required.",
          createSuccess: "Note successfully added.",
        },
        auth: {
          loginTab: "Sign In",
          registerTab: "Register",
          loginTitle: "Sign In",
          loginSubtitle: "Use your Catatan account",
          registerTitle: "Register",
          registerSubtitle: "Create a new Catatan workspace for your team.",
          loggedIn: "You are signed in as",
          logout: "Sign out",
          rememberMe: "Remember me",
          forgotPassword: "Forgot password?",
          loginButton: "Sign In",
          registerButton: "Register",
          fields: {
            emailLabel: "Email",
            emailPlaceholder: "name@catatan.com",
            passwordLabel: "Password",
            teamLabel: "Team / workspace name",
          },
        },
        personal: {
          heading: "My Notes",
          description: "Quick statistics for {{name}}",
          guestName: "guest user",
          loginPrompt: "Sign in via the Login / Register tab to view personal notes.",
          noStats: "No statistics yet.",
          loading: "Loading data...",
          noTodos: "No notes have been created yet.",
        },
        status: {
          completed: "Completed",
          in_progress: "In progress",
          pending: "Pending",
          overdue: "Overdue",
        },
        todo: {
          createdLabel: "Created",
          dueLabel: "Due",
          noDue: "Not set",
        },
        create: {
          heading: "Add Note / Todo",
          description: "Fill out the form to add a new note to Catatan.",
          titleLabel: "Note title",
          titlePlaceholder: "Plan the upcoming sprint",
          descriptionLabel: "Description / additional note",
          dueLabel: "Due date (optional)",
          submitButton: "Post Note",
        },
        alerts: {
          loginTitle: "Please sign in",
          loginMessage: "Sign in before posting new notes.",
        },
      },
      app: {
        scrollTopAria: "Back to top",
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: "id",
  fallbackLng: "id",
  react: {
    useSuspense: false,
  },
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
