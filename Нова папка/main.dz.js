//task1
class Article {
  constructor(title, content) {
    this.title = title;
    this.content = content;
  }
  save() {
    console.log(`Збереження статті: "${this.title}"`);
  }
}
class ArticlePrinter {
  constructor(article) {
    this.article = article;
  }

  print() {
    console.log(`Друк статті:\nЗаголовок: ${this.article.title}\nЗміст: ${this.article.content}`);
  }
}
const article = new Article("SOLID у JavaScript", "Принцип єдиної відповідальності...");
article.save();

const printer = new ArticlePrinter(article);
printer.print();


//tsk2
class DeliveryStrategy {
  calculate(weight) {
    throw new Error("Метод calculate має бути реалізований");
  }
}
class CourierDelivery extends DeliveryStrategy {
  calculate(weight) {
    return weight * 10;
  }
}

class PostalDelivery extends DeliveryStrategy {
  calculate(weight) {
    return weight * 5;
  }
}
class AirDelivery extends DeliveryStrategy {
  calculate(weight) {
    return weight * 20;
  }
}
class DeliveryCostCalculator {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculateCost(weight) {
    return this.strategy.calculate(weight);
  }
}
const courier = new DeliveryCostCalculator(new CourierDelivery());
console.log("Курʼєр:", courier.calculateCost(3)); 
const postal = new DeliveryCostCalculator(new PostalDelivery());
console.log("Пошта:", postal.calculateCost(3)); 
const air = new DeliveryCostCalculator(new AirDelivery());
console.log("Авіа:", air.calculateCost(3)); 



//task3
class Payment {
  pay(amount) {
    throw new Error("Метод pay() має бути реалізований у підкласі");
  }
}
class CreditCardPayment extends Payment {
  pay(amount) {
    console.log(`Оплата карткою: ${amount} грн.`);
  }
}
class PayPalPayment extends Payment {
  pay(amount) {
    console.log(`Оплата через PayPal: ${amount} грн.`);
  }
}

const creditPayment = new CreditCardPayment();
creditPayment.pay(100); 
const paypalPayment = new PayPalPayment();
paypalPayment.pay(200);  


//task4
class MediaPlayer {
  play() {
    throw new Error("Метод play() має бути реалізований");
  }
}
class AudioPlayer extends MediaPlayer {
  play() {
    console.log("Грає аудіо 🎵");
  }
}

class VideoPlayer extends MediaPlayer {
  play() {
    console.log("Грає відео 🎬");
  }
}
const audio = new AudioPlayer();
const video = new VideoPlayer();
audio.play(); 
video.play(); 



//task5
class RestApiClient {
  fetchData() {
    return "Дані з REST API";
  }
}
class GraphQLClient {
  fetchData() {
    return "Дані з GraphQL ";
  }
}
class DataService {
  constructor(apiClient) {
    if (!apiClient.fetchData) {
      throw new Error("API-клієнт повинен реалізовувати метод fetchData()");
    }
    this.apiClient = apiClient;
  }
  getData() {
    return this.apiClient.fetchData();
  }
}
const restService = new DataService(new RestApiClient());
console.log(restService.getData()); 
const gqlService = new DataService(new GraphQLClient());
console.log(gqlService.getData()); 
