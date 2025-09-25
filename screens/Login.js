import React, { useState } from "react";
import { 
  ImageBackground, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  Text, 
  View, 
  StyleSheet, 
  Alert 
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../src/config/firebaseConfig";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Login con email y contraseña
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Por favor ingrese ambos campos.");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    } catch (error) {
      let errorMessage = "Hubo un problema al iniciar sesión.";
      switch (error.code) {
        case "auth/invalid-email":
          errorMessage = "El formato del correo electrónico no es válido.";
          break;
        case "auth/wrong-password":
          errorMessage = "La contraseña es incorrecta.";
          break;
        case "auth/user-not-found":
          errorMessage = "No se encontró un usuario con este correo.";
          break;
        case "auth/network-request-failed":
          errorMessage = "Error de conexión, por favor intenta más tarde.";
          break;
      }
      Alert.alert("Error", errorMessage);
    }
  };

  // Login con Google (Web)
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      Alert.alert("¡Bienvenido!", `Hola ${user.displayName}`);
      navigation.reset({ index: 0, routes: [{ name: "Home" }] });
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo iniciar sesión con Google.");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/imagen_login.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.customHeader}>
        <Text style={styles.customHeaderText}>Pizzeria-Rex</Text>
      </View>

      <Image 
        source={require("../assets/logo_rex.png")} 
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.formContainer}>
        <Text style={styles.title}>Iniciar Sesión</Text>

        {/* Email */}
        <View style={styles.inputContainer}>
          <FontAwesome name="envelope" size={20} color="#fff" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Ingrese su correo"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password */}
        <View style={styles.inputContainer}>
          <FontAwesome name="lock" size={20} color="#fff" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Ingrese su contraseña"
            placeholderTextColor="#aaa"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <FontAwesome name={showPassword ? "eye-slash" : "eye"} size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Botón login */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>

        {/* Separador */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>O</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Botón Google */}
        <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
          <FontAwesome name="google" size={20} color="#4285f4" style={styles.googleIcon} />
          <Text style={styles.googleButtonText}>Continuar con Google</Text>
        </TouchableOpacity>

        {/* Crear cuenta */}
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.signUpText}>¿No tienes cuenta aún? Regístrate</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    width: "100%", 
    height: "100%", 
    justifyContent: "center", 
    alignItems: "center" 
  },
  logo: { 
    width: 300, 
    height: 150, 
    marginBottom: 15 
  },
  customHeader: { 
    position: "absolute", 
    top: 0, 
    width: "100%", 
    paddingVertical: 15, 
    backgroundColor: "rgba(0,0,0,0.65)", 
    alignItems: "center" 
  },
  customHeaderText: { 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "bold" 
  },
  formContainer: { 
    backgroundColor: "rgba(0,0,0,0.65)", 
    padding: 20, 
    borderRadius: 10, 
    width: "80%" 
  },
  title: { 
    fontSize: 20, 
    fontWeight: "bold", 
    color: "#fff", 
    textAlign: "center", 
    marginBottom: 20 
  },
  inputContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    borderBottomWidth: 1, 
    borderColor: "#fff", 
    marginBottom: 20 
  },
  icon: { 
    marginRight: 10 
  },
  input: { 
    flex: 1, 
    color: "#fff", 
    paddingVertical: 8 
  },
  button: { 
    backgroundColor: "#C51F1F", 
    padding: 12, 
    borderRadius: 5, 
    alignItems: "center", 
    marginTop: 10 
  },
  buttonText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  separatorContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginVertical: 20 
  },
  separatorLine: { 
    flex: 1, 
    height: 1, 
    backgroundColor: "#fff", 
    opacity: 0.3 
  },
  separatorText: { 
    color: "#fff", 
    paddingHorizontal: 15, 
    fontSize: 14 
  },
  googleButton: { 
    backgroundColor: "#fff", 
    padding: 12, 
    borderRadius: 5, 
    alignItems: "center", 
    flexDirection: "row", 
    justifyContent: "center", 
    marginBottom: 10 
  },
  googleIcon: { 
    marginRight: 10 
  },
  googleButtonText: { 
    color: "#333", 
    fontSize: 16, 
    fontWeight: "bold" 
  },
  signUpText: { 
    marginTop: 15, 
    color: "#ffb74d", 
    textAlign: "center" 
  },
});