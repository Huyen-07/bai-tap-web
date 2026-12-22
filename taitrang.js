function guiThongTin(event) {
  if (event) {
    event.preventDefault();
  }
  var hoten = document.getElementById("hoten").value.trim();
  var diachi = document.getElementById("diachi").value.trim();
  var email = document.getElementById("email").value.trim();
  var tuoi = document.getElementById("tuoi").value.trim();
  var chuyennganh = document.getElementById("chuyennganh").value;
  var yeucau = document.getElementById("yeucau").value.trim();
  var hinhanhInput = document.getElementById("hinhanh");
  if (hoten === "") {
    alert("Vui lòng nhập Họ và tên (*).");
    document.getElementById("hoten").focus();
    return false;
  }
  if (email === "") {
    alert("Vui lòng nhập Email (*).");
    document.getElementById("email").focus();
    return false;
  }
  if (tuoi === "") {
    alert("Vui lòng nhập Tuổi (*).");
    document.getElementById("tuoi").focus();
    return false;
  }
  var gioiTinhChon = document.querySelector('input[name="gioitinh"]:checked');
  var gioitinh = gioiTinhChon ? gioiTinhChon.value : "Chưa chọn";
  var soThichChon = document.querySelectorAll('input[name="sothich"]:checked');
  var dsSoThich = [];
  for (var i = 0; i < soThichChon.length; i++) {
    dsSoThich.push(soThichChon[i].value);
  }
  var sothich = dsSoThich.length > 0 ? dsSoThich.join(", ") : "Không chọn";
  var tenHinh =
    hinhanhInput && hinhanhInput.files.length > 0
      ? hinhanhInput.files[0].name
      : "Chưa chọn hình";
  var noiDungThongBao =
    "GỞI THÔNG TIN THÀNH CÔNG!\n\n" +
    "- Họ và tên: " + hoten + "\n" +
    "- Địa chỉ: " + (diachi || "Chưa nhập") + "\n" +
    "- Email: " + email + "\n" +
    "- Giới tính: " + gioitinh + "\n" +
    "- Tuổi: " + tuoi + "\n" +
    "- Sở thích: " + sothich + "\n" +
    "- Chuyên ngành: " + chuyennganh + "\n" +
    "- Hình ảnh: " + tenHinh + "\n" +
    "- Yêu cầu: " + (yeucau || "Không có");

  alert(noiDungThongBao);
  return false;
}

function nhapLaiThongTin() {
  setTimeout(function () {
    alert("Đã nhập lại biểu mẫu!");
    var hotenInput = document.getElementById("hoten");
    if (hotenInput) {
      hotenInput.focus();
	}
  }, 0);
}
