export const mockCafes = [
    {
        id: 'c1',
        name: '양평 뷰포인트 카페',
        latitude: 37.5451,
        longitude: 127.4265,
        description: '남한강이 한눈에 보이는 라이더 성지',
        tags: ['남한강뷰', '라이더성지', '주차편함'],
        parking_info: '이륜차 전용 주차장 완비 (파쇄석 없음)',
        image_url: 'https://via.placeholder.com/300x200?text=Cafe+A',
    },
    {
        id: 'c2',
        name: '가평 마운틴 롯지',
        latitude: 37.8315,
        longitude: 127.5095,
        description: '유명산 와인딩 후 쉬어가기 좋은 곳',
        tags: ['유명산', '와인딩', '휴식'],
        parking_info: '넓은 아스팔트 주차장, 헬멧 보관소 있음',
        image_url: 'https://via.placeholder.com/300x200?text=Cafe+B',
    },
    {
        id: 'c3',
        name: '춘천 소양강 로스터리',
        latitude: 37.9026,
        longitude: 127.7357,
        description: '탁 트인 소양강 뷰와 맛있는 커피',
        tags: ['소양강뷰', '커피맛집', '할인'],
        parking_info: '주차 공간 넉넉함, 라이더 10% 할인',
        image_url: 'https://via.placeholder.com/300x200?text=Cafe+C',
    },
];

export const mockRoutes = {
    c2: [
        {
            id: 'r1',
            theme: '와인딩 코스',
            distance: '25km',
            poly_coordinates: [
                { latitude: 37.5451, longitude: 127.4265 }, // start (near cafe 1)
                { latitude: 37.6000, longitude: 127.4500 },
                { latitude: 37.7000, longitude: 127.4800 },
                { latitude: 37.8315, longitude: 127.5095 }, // end (cafe 2)
            ],
        },
        {
            id: 'r2',
            theme: '경치 위주 (북한강 뷰)',
            distance: '32km',
            poly_coordinates: [
                { latitude: 37.5451, longitude: 127.4265 },
                { latitude: 37.6500, longitude: 127.3500 }, // detour along the river
                { latitude: 37.7500, longitude: 127.4000 },
                { latitude: 37.8315, longitude: 127.5095 },
            ],
        },
    ],
};

export const mockReviews = [
    {
        id: 'rev1',
        routeId: 'r1',
        userName: 'RiderKim',
        rating: 4.5,
        tags: ['최고의 코너링', '포장 상태 좋음', '경치 좋음'],
        content: '산길 와인딩 타기 딱 좋은 코스입니다. 주말엔 차가 좀 있어요.',
        date: '2023-10-15',
    },
    {
        id: 'rev2',
        routeId: 'r2',
        userName: 'CruiserLee',
        rating: 5.0,
        tags: ['초보 추천', '직진 위주', '강변 뷰'],
        content: '북한강 바라보며 여유롭게 크루징하기 너무 좋은 코스네요.',
        date: '2023-10-20',
    }
];
