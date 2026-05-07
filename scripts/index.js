//서브메뉴
const gnb = $('.gnb')
const lnb = $('.lnb')
console.log(gnb,lnb);

lnb.hide(); //모든 서브 숨기기
gnb.on('mouseover',function(){
    /* lnb.show(); */
    lnb.stop().slideDown(1000);
})
gnb.on('mouseout',function(){
    // lnb.hide();
    lnb.stop() .slideUp(1000);
})

//이미지 슬라이드
//3초 간격으로 아래->위 변경
const slide = $(',slide_wrapper');
console.log(slide);
//js의 경우
//slide.style.transform = translateY(0);
//jq의 경우
slide.css('transform', `translateY(-${300*2}px)`);

//매초마다 반복하는 타이머 함수
/* setInterval(function(){},3000); */
let num = 0;
setInterval(function(){
    num++
    if(num>2) num = 0;
    console.log(num);
    slide.css('transform', `translateY(-${300*num}px)`);
},3000);

//공지사항, 갤러리 탭
//각 제목 클릭시 active 활성화 대상 변경하기
//각 제목 클릭시 해당 내용 보이고 나머지 숨기기
const title = $('.c1 .title a');
const contents = $('.c1 .contents > div');
console.log(title, contents);

contents.eq(1).hide(); //eq번째 숨기기
//js의 경우(위)
//contents[0].style.display = 'none';
//contents[1].style.display = 'none';

//js의 경우
//title[0].classList.remove('active');
//title[1].classList.add('active');
//for(let i of title{ i.addEventListener('click',function(){})}
//jq의 경우
title.on('click',function(){
    title.removeClass('active');
    //$(this) == 현재 이벤트한 대상을 출력하라는 제이쿼리함수
    console.log($(this));
    $(this).addClass('active'); //누른대상 active 적용

    //클릭한 제목에 따라 관련 내용 보이기
    console.log($(this).index());
    const i = $(this).index();
    contents.hide();
    contents.eq(i).show();
})


//1. 팝업 초기 숨기기
//2. 공지사항 첫 글 클릭 시 팝업 보이기
//3. 팝업 안 닫기 클릭 시 팝업 숨기기

const popup = $('.popup');
const popupClose = $('.popup #close');
const noticeFirst = $('.notice a:nth-child(1)');

popup.hide(); //1
noticeFirst.on('click',function(){ popup.show(); }) //2
popupClose.on('click',function(){ popup.hide(); }) //3