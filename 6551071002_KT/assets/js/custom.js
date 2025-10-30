$(document).ready(function () {
  const $productsList = $('.category-item');
  const $toggleBtn = $('.nut');
  $productsList.show();

  $toggleBtn.on('click', function () {
    $productsList.fadeToggle(400, function () {
      const isHidden = $productsList.is(':hidden');
      $toggleBtn.text(isHidden ? 'Hiện danh mục sản phẩm' : 'Ẩn danh mục sản phẩm');
    });
  });
});