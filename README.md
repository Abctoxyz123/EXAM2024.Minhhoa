# Task List App

## Giới thiệu

Đây là ứng dụng **Task List** được xây dựng theo đề thi minh họa môn **Nền tảng phát triển Web**.
Ứng dụng cho phép hiển thị danh sách công việc và thêm mới công việc thông qua form nhập liệu.

## Công nghệ sử dụng

* HTML
* CSS
* Bootstrap
* JavaScript
* ReactJS
* JSON

## Chức năng chính

* Hiển thị giao diện danh sách công việc.
* Hiển thị thông tin từng task gồm:

  * Tên công việc
  * Mức độ ưu tiên
  * Trạng thái
* Tạo file `data.json` để lưu dữ liệu giả lập.
* Hiển thị dữ liệu động từ file `data.json`.
* Thêm mới task thông qua form.
* Kiểm tra dữ liệu nhập:

  * Tên task không được vượt quá 100 ký tự.
  * Nếu dữ liệu không hợp lệ, hiển thị thông báo cho người dùng.

## Cấu trúc thư mục tham khảo

```bash
EXAM2024.Minhhoa/
│
├── public/
│   └── data.json
│
├── src/
│   ├── components/
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   └── TaskForm.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Cách chạy dự án

Cài đặt thư viện:

```bash
npm install
```

Chạy dự án:

```bash
npm run dev
```

Sau đó mở trình duyệt theo đường dẫn được hiển thị trong terminal, thường là:

```bash
http://localhost:5173
```

## Dữ liệu mẫu

File `data.json` chứa tối thiểu 5 task, ví dụ:

```json
[
  {
    "id": 1,
    "task": "Go to gym",
    "priority": "High",
    "status": "To Do"
  },
  {
    "id": 2,
    "task": "Read a book",
    "priority": "Low",
    "status": "Done"
  }
]
```

## Ghi chú

Dự án cần đảm bảo mã nguồn rõ ràng, dễ đọc, giao diện cơ bản đẹp và có khả năng hiển thị tốt trên nhiều kích thước màn hình.
