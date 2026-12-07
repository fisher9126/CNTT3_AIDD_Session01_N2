# Báo cáo bài N2 — "Không có test nào lỗi"

## 1. Kết quả `npm test` trước và sau mỗi lần sửa

### Trước khi sửa
- Lệnh trong `package.json`: `"test": "node --test test/*.spec.js"`
- Kết quả `npm test`:
  - `# tests 0`
  - `# suites 0`
  - `# pass 0`
  - `# fail 0`
  - Mã thoát: `0`
- Nhận xét: Trong `test/` các tệp được đặt tên là `*.test.js` (`filters.test.js`, `render.test.js`, `tasks.test.js`), không có tệp nào khớp mẫu `test/*.spec.js` nên `node --test` không chạy bất kỳ test nào.

### Sau lần sửa 1 (`starter/todo-app/package.json`)
- Nội dung sửa: Đổi `"test": "node --test test/*.spec.js"` thành `"test": "node --test test/*.test.js"`.
- Kết quả `npm test`:
  - `# tests 4`
  - `# suites 0`
  - `# pass 3`
  - `# fail 1`
  - Mã thoát: `1`
- Chi tiết lỗi: Test `tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12` trong `test/render.test.js` thất bại với `TypeError: Cannot read properties of undefined (reading 'getFullYear')` tại `todayLocal` (`src/filters.js`), do `renderTitle(tasks, now)` trong `src/render.js` gọi `overdue(tasks)` mà không truyền `now`.

### Sau lần sửa 2 (`starter/todo-app/src/render.js`)
- Nội dung sửa: Trong `renderTitle(tasks, now = new Date())`, truyền `now` vào `overdue(tasks, now)`.
- Kết quả `npm test`:
  - `# tests 4`
  - `# suites 0`
  - `# pass 4`
  - `# fail 0`
  - Mã thoát: `0`

## 2. Vì sao câu "không có test nào lỗi" của agent đúng mà vẫn không đủ để nhận?

- **Đúng về mặt kỹ thuật/câu chữ:** Khi chạy `npm test` ban đầu, `node --test test/*.spec.js` thực sự báo `# fail 0` và thoát với mã `0`, tức là không có test nào bị lỗi trong số các test đã chạy.
- **Không đủ để nghiệm thu:** Số test đã chạy là `# tests 0` (`# pass 0`). Vì mẫu glob `test/*.spec.js` không khớp với ba tệp `test/*.test.js`, bộ kiểm thử chưa hề thực thi bất kỳ ca kiểm thử nào trong dự án. Thực tế, khi sửa đúng lệnh chạy test, hàm `renderTitle` vẫn đang có lỗi (`overdue(tasks)` thiếu `now`) khiến `render.test.js` bị crash.
- **Bài học:** Khi kiểm tra báo cáo từ agent hoặc CI, luôn phải xem **số test đã chạy (`# tests`) và số test qua (`# pass`)** trước khi nhìn số lỗi (`# fail`). Một bộ test chạy 0 ca và báo 0 lỗi không chứng minh được mã nguồn hoạt động đúng.
