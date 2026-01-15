const entities = [
    {
      city: 'Rostov-on-Don LCD admiral',
      area: '81 m2',
      time: '3,5 month',
      image: 'images/png/desktop1.png'
    },
    {
      city: 'Sochi Thieves',
      area: '105 m2',
      time: '4 month',
      image: 'images/png/desktop2.png'
    },
    {
      city: 'Rostov-on-Don Patriotic',
      area: '93 m2',
      time: '3 month',
      image: 'images/png/desktop3.png'
    }
  ];
  
  let currentIndex = 0; // текущий индекс, глобально
  let city, area, time, img, circles, prevBtn, nextBtn;
  
  document.addEventListener('DOMContentLoaded', () => {
    // Находим необходимые DOM элементы
    city = document.querySelector('.city');
    area = document.querySelector('.area');
    time = document.querySelector('.time');
    img = document.querySelector('.image');
    circles = document.querySelectorAll('.circle');
    prevBtn = document.querySelector('.prev');
    nextBtn = document.querySelector('.next');
  
    // Изначальная загрузка
    setEntity(currentIndex);
    updateActiveLi();
  
    // Обработчики кнопок
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + entities.length) % entities.length;
      setEntity(currentIndex);
      updateActiveLi();
    });
  
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % entities.length;
      setEntity(currentIndex);
      updateActiveLi();
    });
  
    // Обработчики для <li> пунктов
    const locationItems = document.querySelectorAll('.locations li');
    locationItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        currentIndex = index;
        setEntity(currentIndex);
        updateActiveLi();
      });
    });
  });
  
  // Обновление данных в DOM
  const setEntity = (index) => {
    city.innerText = entities[index].city;
    area.innerText = entities[index].area;
    time.innerText = entities[index].time;
    img.style.backgroundImage = `url(${entities[index].image})`;
    updateCircles();
  };
  
  // Обновление активных кругов
  const updateCircles = () => {
    circles.forEach((circle, index) => {
      circle.classList.toggle('active', index === currentIndex);
    });
  };
  
  // Обновление активных <li> элементов
  const updateActiveLi = () => {
    const locationItems = document.querySelectorAll('.locations li');
    locationItems.forEach((item, index) => {
      if (index === currentIndex) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  };


/*const entities = [
    {
      city: 'Rostov-on-Don LCD admiral',
      area: '81 m2',
      time: '3,5 month',
      image: 'images/png/desktop1.png'
    },
    {
      city: 'Sochi Thieves',
      area: '105 m2',
      time: '4 month',
      image: 'images/png/desktop2.png'
    },
    {
      city: 'Rostov-on-Don Patriotic',
      area: '93 m2',
      time: '3 month',
      image: 'images/png/desktop3.png'
    }
  ];
  
  let currentIndex = 0; // глобальный счетчик
  
  // Объявляем переменные вне DOMContentLoaded, чтобы можно было ими управлять
  let city, area, time, img, circles, prevBtn, nextBtn;
  
  document.addEventListener('DOMContentLoaded', () => {
    // Находим элементы DOM
    city = document.querySelector('.city');
    area = document.querySelector('.area');
    time = document.querySelector('.time');
    img = document.querySelector('.image');
    circles = document.querySelectorAll('.circle');
    prevBtn = document.querySelector('.prev');
    nextBtn = document.querySelector('.next');
  
    // Инициализация
    setEntity(currentIndex);
    
    
    // Обработчики кнопок навигации
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + entities.length) % entities.length;
      setEntity(currentIndex);
    });
  
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % entities.length;
      setEntity(currentIndex);
    });
  
    // Обработчики для пунктов .locations li
    const locationItems = document.querySelectorAll('.locations li');
  
    locationItems.forEach(item => {
      item.addEventListener('click', () => {
        locationItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        // Можно добавить обновление `currentIndex` при клике, если нужно, например:
        currentIndex = Array.from(locationItems).indexOf(item);
        setEntity(currentIndex);
      });
    });
  });
  
  // Обновление кругов
  const updateCircles = () => {
    circles.forEach((circle, index) => {
      circle.classList.toggle('active', index === currentIndex);
    });
  };
  
  // Обновление информации по текущему объекту
  const setEntity = (index) => {
    city.innerText = entities[index].city;
    area.innerText = entities[index].area;
    time.innerText = entities[index].time;
    img.style.backgroundImage = `url(${entities[index].image})`;
    updateCircles();
  };*/




