
jQuery(document).ready(function() {
  equalizer();
});

jQuery(window).resize(function() {
  equalizer();
});

jQuery(window).resize(function() {
  equalizer();
});

function equalizer() {
  var max = -1;
  $(".diff_btn_click_req").css('min-height','auto');
  $('.diff_btn_click_req').each(function() {

      var minHeight = $(this).innerHeight();
      max = minHeight > max ? minHeight : max;

  });
  $(".diff_btn_click_req").css('min-height', max);

}

  var max = -1;
  $(".diff_btn_num").css('min-height','auto');
  $('.diff_btn_num').each(function() {

      var minHeight = $(this).innerHeight();
      max = minHeight > max ? minHeight : max;

  });
  $(".diff_btn_num").css('min-height', max);

  var max = -1;
  $("li.txt_center").css('min-height','auto');
  $('li.txt_center').each(function() {

      var minHeight = $(this).innerHeight();
      max = minHeight > max ? minHeight : max;

  });
  $("li.txt_center").css('min-height', max);














mobileOnlySlider(".why_choose_slide", false, false, 1.2, 1, 767);

function mobileOnlySlider($slidername, $dots, $arrows, $slidestoShow, $slidestoScroll, $breakpoint) {
	var slider = $($slidername);
	var settings = {
		mobileFirst: true,
		dots: true,
		arrows: true,
		slidesToShow: $slidestoShow,
    slidesToScroll: $slidestoScroll,
		infinite: false,
		responsive: [
			{
				breakpoint: $breakpoint,
				settings: "unslick"
			}
		]
	};

	slider.slick(settings);

	$(window).on("resize", function () {
		if ($(window).width() > $breakpoint) {
			return;
		}
		if (!slider.hasClass("slick-initialized")) {
			return slider.slick(settings);
		}
	});
}


