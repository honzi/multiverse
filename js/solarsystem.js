globalThis.level_json = JSON.parse(`
{
  "camera_zoom_max": 0,
  "spawn": {
    "position_x": 1150,
    "position_y": 5,
    "position_z": 150,
    "speed": 1.5
  },
  "characters": [
    {
      "id": "space",
      "base": true,
      "spawn": false
    }
  ],
  "prefabs": [
    {
      "type": "webgl_primitive_stars",
      "properties": {
        "prefix": "stars",
        "groups": ["skybox"],
        "radius": 200,
        "stars": 999
      }
    },
    {
      "type": "webgl_primitive_cuboid",
      "properties": {
        "prefix": "base",
        "bottom": false,
        "draw": false,
        "position_x": 1500,
        "position_y": 10,
        "position_z": 150,
        "size_x": -800,
        "size_y": -20,
        "size_z": -80,
        "top": {
          "alpha": 0.2,
          "draw": true,
          "vertex_colors": [0.5, 0.5, 0.5, 1]
        }
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "sun_0",
        "color_top0": [1, 0.5, 0, 1],
        "color_top1": [1, 0, 0, 1],
        "radius_x": 1093,
        "radius_y": 1093,
        "radius_z": 1093,
        "slices_latitude": 40,
        "slices_longitude": 40
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "mercury_1",
        "color_top0": [0.6, 0.6, 0.6, 1],
        "color_top1": [0.3, 0.3, 0.3, 1],
        "position_x": 1110,
        "radius_x": 3.829,
        "radius_y": 3.829,
        "radius_z": 3.829,
        "slices_latitude": 8,
        "slices_longitude": 8
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "venus_2",
        "color_top0": [0.9, 0.7, 0.4, 1],
        "color_top1": [0.8, 0.6, 0, 1],
        "position_x": 1127,
        "radius_x": 9.499,
        "radius_y": 9.499,
        "radius_z": 9.499,
        "slices_latitude": 8,
        "slices_longitude": 8
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "earth_3",
        "color_top0": [0, 1, 0, 1],
        "color_top1": [0, 0, 1, 1],
        "position_x": 1150,
        "radius_x": 10,
        "radius_y": 10,
        "radius_z": 10,
        "slices_latitude": 8,
        "slices_longitude": 8
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "mars_4",
        "color_top0": [1, 0.4, 0, 1],
        "color_top1": [1, 0, 0, 1],
        "position_x": 1170,
        "radius_x": 5.32,
        "radius_y": 5.32,
        "radius_z": 5.32,
        "slices_latitude": 8,
        "slices_longitude": 8
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "jupiter_5",
        "color_top0": [1, 0.6, 0.3, 1],
        "color_top1": [0.6, 0.3, 0.2, 1],
        "position_x": 1300,
        "radius_x": 109.7,
        "radius_y": 109.7,
        "radius_z": 109.7
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "saturn_6",
        "color_top0": [0.8, 0.7, 0.5, 1],
        "color_top1": [0.7, 0.6, 0.4, 1],
        "position_x": 1520,
        "radius_x": 91.4,
        "radius_y": 91.4,
        "radius_z": 91.4
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "uranus_7",
        "color_top0": [0.7, 0.7, 1, 1],
        "color_top1": [0.6, 0.6, 1, 1],
        "position_x": 1660,
        "radius_x": 39.81,
        "radius_y": 39.81,
        "radius_z": 39.81
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "neptune_8",
        "color_top0": [0.4, 0.4, 1, 1],
        "color_top1": [0.3, 0.3, 1, 1],
        "position_x": 1750,
        "radius_x": 38.65,
        "radius_y": 38.65,
        "radius_z": 38.65
      }
    },
    {
      "type": "webgl_primitive_ellipsoid",
      "properties": {
        "prefix": "pluto_9",
        "color_top0": [0.9, 0.9, 0.9, 1],
        "color_top1": [0.5, 0.3, 0, 1],
        "position_x": 1800,
        "radius_x": 1.86,
        "radius_y": 1.86,
        "radius_z": 1.86,
        "slices_latitude": 8,
        "slices_longitude": 8
      }
    }
  ]
}
`);
