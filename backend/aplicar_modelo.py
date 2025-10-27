import pandas as pd
import joblib
from datetime import date
from sqlalchemy import create_engine

# Configura tu conexión a PostgreSQL
usuario = 'postgres'
contrasena = '1234'
host = 'localhost'
puerto = '5432'
nombre_bd = 'captacion_clientes'

engine = create_engine(f'postgresql+psycopg2://{usuario}:{contrasena}@{host}:{puerto}/{nombre_bd}')

# Leer datos de la tabla dataset_subido
query = '''
SELECT 
    id_lead, riesgo, segmento, nivel_educativo, de_profesion, sow,
    historial_bancario, nivel_ingresos, edad, estado_civil,
    situacion_laboral, genero, territorio
FROM dataset_subido
'''
df = pd.read_sql(query, engine)

# Preprocesar (codificar variables categóricas)
cat_cols = df.select_dtypes(include=['object']).columns
for col in cat_cols:
    df[col] = df[col].astype('category').cat.codes

# Asegurar que el nombre coincida exactamente con el del entrenamiento
df.rename(columns={'de_profesion': 'De_profesion'}, inplace=True)


# Cargar el modelo
model = joblib.load('modelo_xgboost.pkl')

# Predecir
df['probabilidad'] = model.predict_proba(df.drop(columns=['id_lead']))[:, 1]
df['resultado_modelo'] = df['probabilidad'] >= 0.5
df['fecha_prediccion'] = date.today()

# Guardar en la tabla predicciones
df[['id_lead', 'probabilidad', 'resultado_modelo', 'fecha_prediccion']].to_sql(
    'predicciones',
    con=engine,
    if_exists='append',
    index=False
)
