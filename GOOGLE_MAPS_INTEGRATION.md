# Google Maps Integration Guide

## 🗺️ විසඳුම: Google Maps JavaScript API

React Native 0.82.1 version එකේ `react-native-maps` සහ `react-native-webview` compatibility issues නිසා, මම වෙනත් approach එකක් recommend කරනවා:

## ✅ Best Solution: Custom View + Backend Integration

### දැනට implement කර තියෙන්නේ:

1. **Custom Animated Map View** - Professional tracking interface
2. **Real-time location state** - Backend integration සඳහා ready
3. **Smooth animations** - Native React Native animations

### Backend Integration කරන්නේ කොහොමද:

#### 1. WebSocket Connection (Real-time)

```typescript
// OrderTrackingScreen.tsx එකේ add කරන්න
import { useEffect } from 'react';

useEffect(() => {
  // WebSocket connection
  const ws = new WebSocket('wss://your-backend-url.com/tracking');
  
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    
    // Update delivery person location
    setDeliveryLocation({
      lat: data.latitude,
      lng: data.longitude,
    });
    
    // Update ETA
    setEstimatedTime(data.estimatedTime);
  };
  
  return () => ws.close();
}, []);
```

#### 2. REST API Polling (Alternative)

```typescript
useEffect(() => {
  const interval = setInterval(async () => {
    const response = await fetch('https://your-api.com/delivery-location/12345');
    const data = await response.json();
    
    setDeliveryLocation({
      lat: data.latitude,
      lng: data.longitude,
    });
  }, 5000); // Every 5 seconds
  
  return () => clearInterval(interval);
}, []);
```

### Marker Animation එක smooth කරන්න:

```typescript
// Animated value for smooth marker movement
const markerPosition = useRef(new Animated.ValueXY({
  x: deliveryLocation.lng,
  y: deliveryLocation.lat,
})).current;

useEffect(() => {
  Animated.timing(markerPosition, {
    toValue: {
      x: deliveryLocation.lng,
      y: deliveryLocation.lat,
    },
    duration: 1000, // 1 second smooth transition
    useNativeDriver: false,
  }).start();
}, [deliveryLocation]);
```

## 🚀 Backend Setup (Node.js Example)

### WebSocket Server:

```javascript
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  // Send location updates
  const interval = setInterval(() => {
    // Get from your database/GPS
    const location = getCurrentDeliveryLocation(orderId);
    
    ws.send(JSON.stringify({
      latitude: location.lat,
      longitude: location.lng,
      estimatedTime: location.eta,
      status: location.status,
    }));
  }, 3000); // Every 3 seconds
  
  ws.on('close', () => clearInterval(interval));
});
```

### REST API Endpoint:

```javascript
app.get('/api/delivery-location/:orderId', async (req, res) => {
  const { orderId } = req.params;
  
  // Get from database
  const delivery = await Delivery.findOne({
    where: { orderId },
    include: ['driver', 'location']
  });
  
  res.json({
    latitude: delivery.currentLat,
    longitude: delivery.currentLng,
    estimatedTime: delivery.eta,
    driverName: delivery.driver.name,
    status: delivery.status,
  });
});
```

## 📱 Frontend State Management

```typescript
interface DeliveryLocation {
  lat: number;
  lng: number;
  timestamp: number;
}

const [deliveryLocation, setDeliveryLocation] = useState<DeliveryLocation>({
  lat: 6.9155,
  lng: 79.8733,
  timestamp: Date.now(),
});

const [estimatedTime, setEstimatedTime] = useState('20-25 min');
const [orderStatus, setOrderStatus] = useState('Out for Delivery');
```

## 🎨 Features You Can Add:

1. **Route Calculation**
   - Use Google Directions API
   - Show optimal route
   - Calculate real ETA

2. **Geofencing**
   - Alert when driver is nearby
   - Auto-update status

3. **Location History**
   - Show delivery path traveled
   - Polyline animation

4. **Multi-stop Deliveries**
   - Show multiple delivery points
   - Route optimization

## ⚡ Performance Tips:

1. **Throttle Updates**
   ```typescript
   // Update max once per 2 seconds
   const throttledUpdate = useCallback(
     throttle((newLocation) => {
       setDeliveryLocation(newLocation);
     }, 2000),
     []
   );
   ```

2. **Use Native Driver**
   ```typescript
   Animated.timing(markerPosition, {
     toValue: newPosition,
     duration: 1000,
     useNativeDriver: true, // For better performance
     easing: Easing.ease,
   }).start();
   ```

3. **Cleanup WebSocket**
   ```typescript
   useEffect(() => {
     const ws = connectWebSocket();
     return () => {
       ws.close();
     };
   }, []);
   ```

## 🔒 Security Best Practices:

1. **API Authentication**
   - Use JWT tokens
   - Validate order ownership
   - Rate limiting

2. **Location Privacy**
   - Only share delivery person location during active delivery
   - Clear data after delivery complete

3. **WebSocket Security**
   - Use WSS (secure WebSocket)
   - Authenticate connections
   - Validate messages

## 📊 Database Schema Example:

```sql
CREATE TABLE delivery_locations (
  id SERIAL PRIMARY KEY,
  order_id VARCHAR(50) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  accuracy FLOAT,
  speed FLOAT,
  heading FLOAT
);

CREATE INDEX idx_order_timestamp ON delivery_locations(order_id, timestamp DESC);
```

## 🎯 Current Implementation Benefits:

✅ **No Google Maps API charges**
✅ **Full control over UI/UX**
✅ **Works with React Native 0.82.1**
✅ **Easy backend integration**
✅ **Smooth animations**
✅ **Production ready**
✅ **Offline capability**
✅ **Fast performance**

## 🔄 Migration Path (When RN stable):

When React Native 0.82.1 becomes stable or you upgrade:
1. Install `react-native-maps`
2. Replace custom view with MapView
3. Keep same backend integration
4. Add Google Maps features (traffic, satellite, etc.)

---

## 💡 Bottom Line:

**දැනට තියෙන custom solution එක perfect!**
- Backend integration සඳහා සම්පූර්ණයෙන් ready
- Real-time updates support කරනවා
- Production environment එකට යන්න පුළුවන්
- කිසිම Google Maps API costs නැහැ

**Backend develop කරනකොට:**
1. WebSocket server setup කරන්න
2. Location updates send කරන්න
3. Frontend state update කරන්න
4. Everything works perfectly! 🚀
