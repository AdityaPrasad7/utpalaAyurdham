(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* Preloader Effect */
	$window.on('load', function(){
		$(".preloader").fadeOut(600);
	});

	/* Sequential Video Background */
	if($('.hero-video-bg').length){
		const videos = [
			document.querySelector('.hero-video-primary'),
			document.querySelector('.hero-video-secondary'),
			document.querySelector('.hero-video-tertiary'),
			document.querySelector('.hero-video-quaternary')
		].filter(Boolean);
		
		if(videos.every(video => video !== null)){
			let currentIndex = 0;
			
			// Start with first video
			videos[0].play();
			
			// Function to switch to next video
			function switchToNextVideo() {
				const currentVideo = videos[currentIndex];
				const nextIndex = (currentIndex + 1) % videos.length;
				const nextVideo = videos[nextIndex];

				// Prepare next video
				nextVideo.currentTime = 0;
				nextVideo.style.opacity = '0';
				nextVideo.play();

				// Crossfade: bring next in while fading current out
				nextVideo.style.opacity = '1';
				currentVideo.style.opacity = '0';

				// After transition, pause the one we faded out
				setTimeout(() => {
					currentVideo.pause();
					currentIndex = nextIndex;
				}, 1600);
			}
			
			// Listen for video end events
			videos.forEach(video => {
				video.addEventListener('ended', switchToNextVideo);
			});
			
			// Switch videos every 8 seconds as fallback
			setInterval(switchToNextVideo, 8000);
		}
	}

	/* Sticky Header */	
	if($('.active-sticky-header').length){
		$window.on('resize', function(){
			setHeaderHeight();
		});

		function setHeaderHeight(){
	 		$("header.main-header").css("height", $('header .header-sticky').outerHeight());
		}	
	
		$window.on("scroll", function() {
			var fromTop = $(window).scrollTop();
			setHeaderHeight();
			var headerHeight = $('header .header-sticky').outerHeight()
			$("header .header-sticky").toggleClass("hide", (fromTop > headerHeight + 100));
			$("header .header-sticky").toggleClass("active", (fromTop > 600));
		});
	}	
	
	/* Slick Menu JS */
	$('#menu').slicknav({
		label : '',
		prependTo : '.responsive-menu'
	});

	if($("a[href='#top']").length){
		$(document).on("click", "a[href='#top']", function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}

	/* Feature Cards Slider JS */
	if ($('.feature-slider').length) {
		const feature_slider = new Swiper('.feature-slider .swiper', {
			slidesPerView : 4,
			speed: 1000,
			spaceBetween: 20,
			loop: true,
			preloadImages: true,
			lazy: {
				loadPrevNext: true,
				loadPrevNextAmount: 2,
			},
			autoplay: {
				delay: 3000,
			},
			navigation: {
				nextEl: '.feature-button-next',
				prevEl: '.feature-button-prev',
			},
			breakpoints: {
				320:{
					slidesPerView: 1,
					spaceBetween: 20,
				},
				768:{
					slidesPerView: 2,
					spaceBetween: 20,
				},
				991:{
					slidesPerView: 3,
					spaceBetween: 20,
				},
				1200:{
					slidesPerView: 4,
					spaceBetween: 20,
				}
			}
		});

		// Stop slider when card is clicked
		$('.feature-item').on('click', function() {
			feature_slider.autoplay.stop();
		});

		// Resume slider when navigation buttons are clicked
		$('.feature-button-prev, .feature-button-next').on('click', function() {
			feature_slider.autoplay.start();
		});
	}

	/* testimonial Slider JS */
	if ($('.testimonial-slider').length) {
		const testimonial_slider = new Swiper('.testimonial-slider .swiper', {
			slidesPerView : 1,
			speed: 1000,
			spaceBetween: 60,
			loop: true,
			autoplay: {
				delay: 5000,
			},
			pagination: {
				el: '.testimonial-pagination',
				clickable: true,
			},
			navigation: {
				nextEl: '.testimonial-button-next',
				prevEl: '.testimonial-button-prev',
			},
			breakpoints: {
				768:{
					slidesPerView: 1,
				},
				991:{
					slidesPerView: 1,
				}
			}
		});
	}

	/* Disease Treatment Cards Slider JS */
	if ($('.disease-treatment-slider').length) {
		const disease_treatment_slider = new Swiper('.disease-treatment-slider .swiper', {
			slidesPerView : 4,
			speed: 600,
			spaceBetween: 20,
			loop: true,
			preloadImages: false,
			lazy: {
				loadPrevNext: true,
				loadPrevNextAmount: 2
			},
			autoplay: {
				delay: 3000,
				disableOnInteraction: false,
			},
			navigation: {
				nextEl: '.disease-treatment-button-next',
				prevEl: '.disease-treatment-button-prev',
			},
			on: {
				init: function() {
					// Initialize cards with reduced animation delay
					$('.disease-treatment-card').each(function(index) {
						$(this).css('animation-delay', (index * 0.1) + 's');
					});
				}
			},
			breakpoints: {
				320:{
					slidesPerView: 1,
					spaceBetween: 20,
				},
				768:{
					slidesPerView: 2,
					spaceBetween: 20,
				},
				991:{
					slidesPerView: 3,
					spaceBetween: 20,
				},
				1200:{
					slidesPerView: 4,
					spaceBetween: 20,
				}
			}
		});

		// Stop slider when card is clicked
		$('.disease-treatment-card').on('click', function() {
			disease_treatment_slider.autoplay.stop();
		});

		// Resume slider when navigation buttons are clicked
		$('.disease-treatment-button-prev, .disease-treatment-button-next').on('click', function() {
			disease_treatment_slider.autoplay.start();
		});
	}

	/* Treatment Cards Slider JS */
	if ($('.treatment-slider').length) {
		const treatment_slider = new Swiper('.treatment-slider', {
			slidesPerView : 4,
			speed: 600,
			spaceBetween: 20,
			loop: true,
			preloadImages: false,
			lazy: {
				loadPrevNext: true,
				loadPrevNextAmount: 2
			},
			autoplay: {
				delay: 4000,
				disableOnInteraction: false,
			},
			navigation: {
				nextEl: '.treatment-button-next',
				prevEl: '.treatment-button-prev',
			},
			breakpoints: {
				320:{
					slidesPerView: 1,
					spaceBetween: 20,
				},
				768:{
					slidesPerView: 2,
					spaceBetween: 20,
				},
				991:{
					slidesPerView: 3,
					spaceBetween: 20,
				},
				1200:{
					slidesPerView: 4,
					spaceBetween: 20,
				}
			}
		});

		// Stop slider when card is clicked
		$('.treatment-slider .feature-item').on('click', function() {
			treatment_slider.autoplay.stop();
		});

		// Resume slider when navigation buttons are clicked
		$('.treatment-button-prev, .treatment-button-next').on('click', function() {
			treatment_slider.autoplay.start();
		});
	}

	/* Skill Bar */
	if ($('.skills-progress-bar').length) {
		$('.skills-progress-bar').waypoint(function() {
			$('.skillbar').each(function() {
				$(this).find('.count-bar').animate({
				width:$(this).attr('data-percent')
				},2000);
			});
		},{
			offset: '70%'
		});
	}

	/* Youtube Background Video JS */
	if ($('#herovideo').length) {
		var myPlayer = $("#herovideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, {
                autoAlpha: 1
            });
            tl.from(container, 1, {
                xPercent: -100,
                ease: Power2.out
            });
            tl.from(image, 1, {
                xPercent: 100,
                scale: 1,
                delay: -1,
                ease: Power2.out
            });
        });
    }

	/* Text Effect Animation */
	if ($('.text-anime-style-1').length) {
		let staggerAmount 	= 0.05,
			translateXValue = 0,
			delayValue 		= 0.5,
		   animatedTextElements = document.querySelectorAll('.text-anime-style-1');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
				gsap.from(animationSplitText.words, {
				duration: 1,
				delay: delayValue,
				x: 20,
				autoAlpha: 0,
				stagger: staggerAmount,
				scrollTrigger: { trigger: element, start: "top 85%" },
				});
		});		
	}
	
	if ($('.text-anime-style-2').length) {				
		let	 staggerAmount 		= 0.03,
			 translateXValue	= 20,
			 delayValue 		= 0.1,
			 easeType 			= "power2.out",
			 animatedTextElements = document.querySelectorAll('.text-anime-style-2');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
				gsap.from(animationSplitText.chars, {
					duration: 1,
					delay: delayValue,
					x: translateXValue,
					autoAlpha: 0,
					stagger: staggerAmount,
					ease: easeType,
					scrollTrigger: { trigger: element, start: "top 85%"},
				});
		});		
	}
	
	if ($('.text-anime-style-3').length) {		
		let	animatedTextElements = document.querySelectorAll('.text-anime-style-3');
		
		 animatedTextElements.forEach((element) => {
			//Reset if needed
			if (element.animation) {
				element.animation.progress(1).kill();
				element.split.revert();
			}

			element.split = new SplitText(element, {
				type: "lines,words,chars",
				linesClass: "split-line",
			});
			gsap.set(element, { perspective: 400 });

			gsap.set(element.split.chars, {
				opacity: 0,
				x: "50",
			});

			element.animation = gsap.to(element.split.chars, {
				scrollTrigger: { trigger: element,	start: "top 90%" },
				x: "0",
				y: "0",
				rotateX: "0",
				opacity: 1,
				duration: 1,
				ease: Back.easeOut,
				stagger: 0.02,
			});
		});		
	}

	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if($parallaxie.length && ($window.width() > 991))
	{
		if ($window.width() > 768) {
			$parallaxie.parallaxie({
				speed: 0.55,
				offset: 0,
			});
		}
	}

	/* Zoom Gallery screenshot */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300, // don't foget to change the duration also in CSS
			opener: function(element) {
			  return element.find('img');
			}
		}
	});

	/* Contact form validation */
	var $contactform = $("#contactForm");
	$contactform.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitForm();
		}
	});

	function submitForm(){
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: "form-process.php",
			data: $contactform.serialize(),
			success : function(text){
				if (text === "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
			}
		});
	}

	function formSuccess(){
		$contactform[0].reset();
		submitMSG(true, "Message Sent Successfully!")
	}

	function submitMSG(valid, msg){
		if(valid){
			var msgClasses = "h4 text-success";
		} else {
			var msgClasses = "h4 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Contact form validation end */

	/* Appointment form validation */
	var $appointmentForm = $("#appointmentForm");
	$appointmentForm.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitappointmentForm();
		}
	});

	function submitappointmentForm(){
		/* Ajax call to submit form */
		$.ajax({
			type: "POST",
			url: "form-appointment.php",
			data: $appointmentForm.serialize(),
			success : function(text){
				if (text === "success"){
					appointmentformSuccess();
				} else {
					appointmentsubmitMSG(false,text);
				}
			}
		});
	}

	function appointmentformSuccess(){
		$appointmentForm[0].reset();
		appointmentsubmitMSG(true, "Message Sent Successfully!")
	}

	function appointmentsubmitMSG(valid, msg){
		if(valid){
			var msgClasses = "h3 text-success";
		} else {
			var msgClasses = "h3 text-danger";
		}
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}
	/* Appointment form validation end */

	/* Animated Wow Js */	
	new WOW().init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}

	/* Services Item Active Start */
	var $service_list = $('.service-list');
	if ($service_list.length) {
		var $service_item = $service_list.find('.service-item');

		if ($service_item.length) {
			$service_item.on({
				mouseenter: function () {
					if (!$(this).hasClass('active')) {
						$service_item.removeClass('active'); 
						$(this).addClass('active'); 
					}
				},
				mouseleave: function () {
					// Optional: Add logic for mouse leave if needed
				}
			});
		}
	}
	/* Services Item Active End */

	/* Feature Item Active Start */
	var $feature_item_box = $('.feature-item-box');
	if ($feature_item_box.length) {
		var $feature_item = $feature_item_box.find('.feature-item');

		if ($feature_item.length) {
			$feature_item.on({
				mouseenter: function () {
					if (!$(this).hasClass('active')) {
						$feature_item.removeClass('active'); 
						$(this).addClass('active'); 
					}
				},
				mouseleave: function () {
					// Optional: Add logic for mouse leave if needed
				}
			});
		}
	}
	/* Feature Item Active End */
	
})(jQuery);